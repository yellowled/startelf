import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RosterEditor from './RosterEditor';

function makePlayer(overrides) {
  return {
    id: 'p1',
    name: '',
    number: '',
    mainPosition: 'TW',
    backupPosition: 'TW',
    thirdPosition: 'TW',
    ...overrides,
  };
}

describe('RosterEditor', () => {
  it('renders the shortened column headers', () => {
    render(<RosterEditor roster={[]} onAdd={() => {}} onUpdate={() => {}} onRemove={() => {}} />);
    expect(screen.getByText('Haupt')).toBeInTheDocument();
    expect(screen.getByText('Neben')).toBeInTheDocument();
    expect(screen.getByText('Weiter')).toBeInTheDocument();
    expect(screen.getByText('Entfernen')).toBeInTheDocument();
  });

  it('shows an empty-state message when the roster has no players', () => {
    render(<RosterEditor roster={[]} onAdd={() => {}} onUpdate={() => {}} onRemove={() => {}} />);
    expect(screen.getByText('Noch keine Spieler.')).toBeInTheDocument();
  });

  it('renders one row per roster player', () => {
    const roster = [makePlayer({ id: 'p1' }), makePlayer({ id: 'p2' }), makePlayer({ id: 'p3' })];
    render(
      <RosterEditor roster={roster} onAdd={() => {}} onUpdate={() => {}} onRemove={() => {}} />
    );
    expect(screen.getAllByTitle('Entfernen')).toHaveLength(3);
    expect(screen.queryByText('Noch keine Spieler.')).not.toBeInTheDocument();
  });

  it('calls onAdd via the "+" button', async () => {
    const onAdd = vi.fn();
    render(<RosterEditor roster={[]} onAdd={onAdd} onUpdate={() => {}} onRemove={() => {}} />);

    await userEvent.click(screen.getByTitle('Spieler hinzufügen'));

    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('calls onUpdate with the player id and the changed field', async () => {
    const onUpdate = vi.fn();
    const roster = [makePlayer({ id: 'p1', name: 'Max' })];
    render(
      <RosterEditor roster={roster} onAdd={() => {}} onUpdate={onUpdate} onRemove={() => {}} />
    );

    await userEvent.type(screen.getByPlaceholderText('Name'), '!');

    expect(onUpdate).toHaveBeenLastCalledWith('p1', { name: 'Max!' });
  });

  it('calls onRemove with the player id when a row is removed', async () => {
    const onRemove = vi.fn();
    const roster = [makePlayer({ id: 'p1' }), makePlayer({ id: 'p2' })];
    render(
      <RosterEditor roster={roster} onAdd={() => {}} onUpdate={() => {}} onRemove={onRemove} />
    );

    await userEvent.click(screen.getAllByTitle('Entfernen')[1]);

    expect(onRemove).toHaveBeenCalledWith('p2');
  });
});
