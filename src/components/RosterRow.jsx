import { POSITIONS, PLAYER_POSITION_FIELDS } from '../data/positions';

function RosterRow({ player, onChange, onRemove }) {
  return (
    <div className="roster-row">
      <input
        type="text"
        className="roster-row__name"
        value={player.name}
        placeholder="Name"
        onChange={(e) => onChange({ name: e.target.value })}
      />
      <input
        type="number"
        className="roster-row__number"
        value={player.number}
        min="1"
        max="99"
        placeholder="#"
        onChange={(e) => onChange({ number: e.target.value })}
      />
      {PLAYER_POSITION_FIELDS.map((field) => (
        <select
          key={field}
          className="roster-row__position"
          value={player[field]}
          onChange={(e) => onChange({ [field]: e.target.value })}
        >
          {POSITIONS.map((pos) => (
            <option key={pos.code} value={pos.code}>
              {pos.code}
            </option>
          ))}
        </select>
      ))}
      <button type="button" className="roster-row__remove" title="Entfernen" onClick={onRemove}>
        -
      </button>
    </div>
  );
}

export default RosterRow;
