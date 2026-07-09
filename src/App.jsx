import { useLocalStorageState } from './hooks/useLocalStorageState';
import { getEligiblePlayers, playerCanPlay } from './utils/selectors';
import { createEmptyPlayer, createDefaultRoster } from './utils/roster';
import { PLAYER_POSITION_FIELDS } from './data/positions';
import { FORMATIONS, FORMATION_NAMES, DEFAULT_FORMATION } from './data/formations';
import FormationSelect from './components/FormationSelect';
import Pitch from './components/Pitch';
import RosterEditor from './components/RosterEditor';
import './App.css';

const DEFAULT_ROSTER = createDefaultRoster();

function App() {
  const [roster, setRoster] = useLocalStorageState('startelf.roster.v1', DEFAULT_ROSTER);
  const [formationName, setFormationName] = useLocalStorageState(
    'startelf.formation.v1',
    DEFAULT_FORMATION
  );
  const [assignments, setAssignments] = useLocalStorageState('startelf.assignments.v1', {});

  const currentSlots = FORMATIONS[formationName] ?? FORMATIONS[DEFAULT_FORMATION];

  const slotsView = currentSlots.map((slot) => ({
    slot,
    value: assignments[slot.id] ?? '',
    players: getEligiblePlayers(roster, assignments, slot),
  }));

  function handleFormationChange(name) {
    setFormationName(name);
    setAssignments({});
  }

  function handleAssignPlayer(slotId, playerId) {
    setAssignments((prev) => {
      const next = { ...prev };
      if (!playerId) delete next[slotId];
      else next[slotId] = playerId;
      return next;
    });
  }

  function handleAddPlayer() {
    setRoster((prev) => [...prev, createEmptyPlayer()]);
  }

  function handleUpdatePlayer(id, patch) {
    setRoster((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));

    if (PLAYER_POSITION_FIELDS.some((field) => field in patch)) {
      setAssignments((prev) => {
        const entry = Object.entries(prev).find(([, playerId]) => playerId === id);
        if (!entry) return prev;
        const [slotId] = entry;
        const slot = currentSlots.find((s) => s.id === slotId);
        const current = roster.find((p) => p.id === id);
        const updated = { ...current, ...patch };
        const stillEligible = slot && playerCanPlay(updated, slot.position);
        if (stillEligible) return prev;
        const next = { ...prev };
        delete next[slotId];
        return next;
      });
    }
  }

  function handleRemovePlayer(id) {
    setRoster((prev) => prev.filter((p) => p.id !== id));
    setAssignments((prev) => {
      const next = { ...prev };
      for (const [slotId, playerId] of Object.entries(next)) {
        if (playerId === id) delete next[slotId];
      }
      return next;
    });
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Startelf</h1>
      </header>
      <main className="app-main">
        <section className="pitch-section">
          <FormationSelect
            value={formationName}
            options={FORMATION_NAMES}
            onChange={handleFormationChange}
          />
          <Pitch slots={slotsView} onAssign={handleAssignPlayer} />
        </section>
        <section className="roster-section">
          <RosterEditor
            roster={roster}
            onAdd={handleAddPlayer}
            onUpdate={handleUpdatePlayer}
            onRemove={handleRemovePlayer}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
