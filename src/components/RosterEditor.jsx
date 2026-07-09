import RosterRow from './RosterRow';
import './RosterEditor.css';

function RosterEditor({ roster, onAdd, onUpdate, onRemove }) {
  return (
    <div className="roster-editor">
      <div className="roster-editor__header">
        <h2>Kader</h2>
        <button type="button" title="Spieler hinzufügen" onClick={onAdd}>
          +
        </button>
      </div>
      <div className="roster-editor__list">
        <div className="roster-row roster-row--header">
          <span>Name</span>
          <span>Nr.</span>
          <span>Haupt</span>
          <span>Neben</span>
          <span>Weiter</span>
          <span>Entfernen</span>
        </div>
        {roster.map((player) => (
          <RosterRow
            key={player.id}
            player={player}
            onChange={(patch) => onUpdate(player.id, patch)}
            onRemove={() => onRemove(player.id)}
          />
        ))}
        {roster.length === 0 && <p className="roster-editor__empty">Noch keine Spieler.</p>}
      </div>
    </div>
  );
}

export default RosterEditor;
