import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pitch from './Pitch';

const slotsView = [
  { slot: { id: 's1', position: 'TW', x: 50, y: 92 }, value: '', players: [] },
  { slot: { id: 's2', position: 'IV', x: 35, y: 72 }, value: '', players: [] },
  { slot: { id: 's3', position: 'IV', x: 65, y: 72 }, value: '', players: [] },
];

describe('Pitch', () => {
  it('renders one position slot per entry in the slots prop', () => {
    render(<Pitch slots={slotsView} onAssign={() => {}} />);
    expect(screen.getAllByRole('combobox')).toHaveLength(slotsView.length);
    expect(screen.getByText('TW')).toBeInTheDocument();
    expect(screen.getAllByText('IV')).toHaveLength(2);
  });

  it('forwards slot assignment changes via onAssign with (slotId, playerId)', async () => {
    const onAssign = vi.fn();
    const players = [{ id: 'p1', name: 'Max Mustermann', number: '1' }];
    const slotsWithPlayers = [
      { slot: { id: 's1', position: 'TW', x: 50, y: 92 }, value: '', players },
    ];
    render(<Pitch slots={slotsWithPlayers} onAssign={onAssign} />);

    await userEvent.selectOptions(screen.getByRole('combobox'), 'p1');

    expect(onAssign).toHaveBeenCalledWith('s1', 'p1');
  });
});
