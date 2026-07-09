import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PositionSlot from './PositionSlot';

const slot = { id: 'slot-1', position: 'TW', x: 50, y: 92 };

describe('PositionSlot', () => {
  it('shows the short position code and the German label as a tooltip', () => {
    render(<PositionSlot slot={slot} value="" players={[]} onChange={() => {}} />);
    expect(screen.getByText('TW')).toBeInTheDocument();
    expect(screen.getByTitle('Torwart')).toBeInTheDocument();
  });

  it('offers a "– frei –" option plus one option per eligible player, numbered without a #', () => {
    const players = [
      { id: 'p1', name: 'Max Mustermann', number: '1' },
      { id: 'p2', name: 'No Number', number: '' },
    ];
    render(<PositionSlot slot={slot} value="" players={players} onChange={() => {}} />);

    expect(screen.getByRole('option', { name: '– frei –' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '1 Max Mustermann' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'No Number' })).toBeInTheDocument();
    expect(screen.queryByText(/#/)).not.toBeInTheDocument();
  });

  it('falls back to "(unbenannt)" for a player without a name', () => {
    const players = [{ id: 'p1', name: '', number: '9' }];
    render(<PositionSlot slot={slot} value="" players={players} onChange={() => {}} />);
    expect(screen.getByRole('option', { name: '9 (unbenannt)' })).toBeInTheDocument();
  });

  it('calls onChange with the slot id and the selected player id', async () => {
    const onChange = vi.fn();
    const players = [{ id: 'p1', name: 'Max Mustermann', number: '1' }];
    render(<PositionSlot slot={slot} value="" players={players} onChange={onChange} />);

    await userEvent.selectOptions(screen.getByRole('combobox'), 'p1');

    expect(onChange).toHaveBeenCalledWith('slot-1', 'p1');
  });
});
