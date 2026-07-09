import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { DEFAULT_ROSTER_SIZE } from './utils/roster';

function getFormationSelect() {
  return document.querySelector('.formation-select select');
}

function getPitchSlots() {
  return [...document.querySelectorAll('.position-slot')];
}

function getPitchSlotsByCode(code) {
  return getPitchSlots().filter(
    (el) => el.querySelector('.position-slot__badge').textContent === code
  );
}

function getPitchSelect(code, occurrence = 0) {
  return getPitchSlotsByCode(code)[occurrence].querySelector('select');
}

function getRosterRows() {
  return [...document.querySelectorAll('.roster-editor__list .roster-row')].filter(
    (el) => !el.classList.contains('roster-row--header')
  );
}

function getRosterRow(index) {
  const row = getRosterRows()[index];
  return {
    row,
    nameInput: row.querySelector('.roster-row__name'),
    numberInput: row.querySelector('.roster-row__number'),
    positionSelects: [...row.querySelectorAll('.roster-row__position')],
    removeButton: row.querySelector('.roster-row__remove'),
  };
}

function selectedText(select) {
  return select.options[select.selectedIndex]?.textContent ?? '';
}

beforeEach(() => {
  localStorage.clear();
});

describe('App', () => {
  it('starts with the default roster size and the 4-4-2 formation', () => {
    render(<App />);

    expect(getRosterRows()).toHaveLength(DEFAULT_ROSTER_SIZE);
    expect(getFormationSelect().value).toBe('4-4-2');
    expect(getPitchSlots()).toHaveLength(11);
    expect(getPitchSlotsByCode('IV')).toHaveLength(2);
    expect(getPitchSlotsByCode('LV')).toHaveLength(1);
    expect(getPitchSlotsByCode('RV')).toHaveLength(1);
  });

  it('lets you fill in a roster player and assign them to a matching pitch slot', async () => {
    render(<App />);
    const { nameInput, numberInput } = getRosterRow(0);

    await userEvent.type(nameInput, 'Max Mustermann');
    await userEvent.type(numberInput, '1');

    const twSelect = getPitchSelect('TW', 0);
    await userEvent.selectOptions(twSelect, '1 Max Mustermann');

    expect(selectedText(twSelect)).toBe('1 Max Mustermann');
  });

  it('does not let an assigned player be picked in a second slot, even an equivalent LV/RV one', async () => {
    render(<App />);
    const { nameInput, numberInput, positionSelects } = getRosterRow(0);

    await userEvent.type(nameInput, 'Leo Schulz');
    await userEvent.type(numberInput, '3');
    await userEvent.selectOptions(positionSelects[0], 'LV');

    const lvSelect = getPitchSelect('LV', 0);
    await userEvent.selectOptions(lvSelect, '3 Leo Schulz');
    expect(selectedText(lvSelect)).toBe('3 Leo Schulz');

    // LV and RV are equivalent positions, but Leo is already sitting in the LV slot
    const rvSelect = getPitchSelect('RV', 0);
    const rvOptionTexts = [...rvSelect.options].map((o) => o.textContent);
    expect(rvOptionTexts).not.toContain('3 Leo Schulz');
  });

  it('resets pitch assignments when the formation is switched', async () => {
    render(<App />);
    const { nameInput, numberInput } = getRosterRow(0);
    await userEvent.type(nameInput, 'Max Mustermann');
    await userEvent.type(numberInput, '1');

    const twSelectBefore = getPitchSelect('TW', 0);
    await userEvent.selectOptions(twSelectBefore, '1 Max Mustermann');
    expect(selectedText(twSelectBefore)).toBe('1 Max Mustermann');

    await userEvent.selectOptions(getFormationSelect(), '4-3-3');

    expect(getFormationSelect().value).toBe('4-3-3');
    const twSelectAfter = getPitchSelect('TW', 0);
    expect(twSelectAfter.value).toBe('');
    expect(selectedText(twSelectAfter)).toBe('– frei –');
  });

  it('clears a slot when the assigned player is edited to no longer qualify for it', async () => {
    render(<App />);
    const { nameInput, numberInput, positionSelects } = getRosterRow(0);
    await userEvent.type(nameInput, 'Erik Fels');
    await userEvent.type(numberInput, '4');
    await userEvent.selectOptions(positionSelects[0], 'IV'); // main position

    const ivSelect = getPitchSelect('IV', 0);
    await userEvent.selectOptions(ivSelect, '4 Erik Fels');
    expect(selectedText(ivSelect)).toBe('4 Erik Fels');

    // change his main position away from IV; backup/third are still the default (TW), not IV
    await userEvent.selectOptions(positionSelects[0], 'MS');

    expect(getPitchSelect('IV', 0).value).toBe('');
  });

  it('clears a slot when the assigned player is removed from the roster', async () => {
    render(<App />);
    const { nameInput, numberInput, removeButton } = getRosterRow(0);
    await userEvent.type(nameInput, 'Max Mustermann');
    await userEvent.type(numberInput, '1');

    const twSelect = getPitchSelect('TW', 0);
    await userEvent.selectOptions(twSelect, '1 Max Mustermann');
    expect(selectedText(twSelect)).toBe('1 Max Mustermann');

    await userEvent.click(removeButton);

    expect(getRosterRows()).toHaveLength(DEFAULT_ROSTER_SIZE - 1);
    expect(getPitchSelect('TW', 0).value).toBe('');
  });

  it('adds a new roster row via the "+" button, beyond the default size', async () => {
    render(<App />);
    await userEvent.click(screen.getByTitle('Spieler hinzufügen'));
    expect(getRosterRows()).toHaveLength(DEFAULT_ROSTER_SIZE + 1);
  });

  it('persists roster edits and pitch assignments to localStorage', async () => {
    render(<App />);
    const { nameInput, numberInput } = getRosterRow(0);
    await userEvent.type(nameInput, 'Max Mustermann');
    await userEvent.type(numberInput, '1');

    const twSelect = getPitchSelect('TW', 0);
    await userEvent.selectOptions(twSelect, '1 Max Mustermann');

    const storedRoster = JSON.parse(localStorage.getItem('startelf.roster.v1'));
    expect(storedRoster[0].name).toBe('Max Mustermann');
    expect(storedRoster[0].number).toBe('1');

    const storedAssignments = JSON.parse(localStorage.getItem('startelf.assignments.v1'));
    expect(storedAssignments[Object.keys(storedAssignments)[0]]).toBe(storedRoster[0].id);
    expect(JSON.parse(localStorage.getItem('startelf.formation.v1'))).toBe('4-4-2');
  });
});
