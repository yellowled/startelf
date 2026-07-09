import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RosterRow from './RosterRow';

function makePlayer(overrides) {
  return {
    id: 'p1',
    name: 'Max Mustermann',
    number: '1',
    mainPosition: 'TW',
    backupPosition: 'IV',
    thirdPosition: 'LV',
    ...overrides,
  };
}

describe('RosterRow', () => {
  it('renders the player name, number and all three position selects with short codes only', () => {
    render(<RosterRow player={makePlayer()} onChange={() => {}} onRemove={() => {}} />);

    expect(screen.getByPlaceholderText('Name')).toHaveValue('Max Mustermann');
    expect(screen.getByPlaceholderText('#')).toHaveValue(1);

    const selects = screen.getAllByRole('combobox');
    expect(selects).toHaveLength(3);
    expect(selects[0].value).toBe('TW');
    expect(selects[1].value).toBe('IV');
    expect(selects[2].value).toBe('LV');
    // options should show only the short code, e.g. "TW", not "TW – Torwart"
    expect(screen.getAllByRole('option', { name: 'TW' }).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Torwart/)).not.toBeInTheDocument();
  });

  it('calls onChange with a name patch when the name input changes', async () => {
    const onChange = vi.fn();
    render(<RosterRow player={makePlayer()} onChange={onChange} onRemove={() => {}} />);

    await userEvent.type(screen.getByPlaceholderText('Name'), '!');

    expect(onChange).toHaveBeenLastCalledWith({ name: 'Max Mustermann!' });
  });

  it('calls onChange with the right field for each of the three position selects', async () => {
    const onChange = vi.fn();
    render(<RosterRow player={makePlayer()} onChange={onChange} onRemove={() => {}} />);
    const selects = screen.getAllByRole('combobox');

    await userEvent.selectOptions(selects[0], 'IV');
    expect(onChange).toHaveBeenCalledWith({ mainPosition: 'IV' });

    await userEvent.selectOptions(selects[1], 'ZM');
    expect(onChange).toHaveBeenCalledWith({ backupPosition: 'ZM' });

    await userEvent.selectOptions(selects[2], 'MS');
    expect(onChange).toHaveBeenCalledWith({ thirdPosition: 'MS' });
  });

  it('calls onRemove when the remove button is clicked, and it is labelled "-" with an "Entfernen" tooltip', async () => {
    const onRemove = vi.fn();
    render(<RosterRow player={makePlayer()} onChange={() => {}} onRemove={onRemove} />);

    const button = screen.getByTitle('Entfernen');
    expect(button).toHaveTextContent('-');

    await userEvent.click(button);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
