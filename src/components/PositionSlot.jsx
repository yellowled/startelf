import { getPositionLabel } from '../data/positions';
import './PositionSlot.css';

function PositionSlot({ slot, value, players, onChange }) {
  return (
    <div
      className="position-slot"
      style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
      title={getPositionLabel(slot.position)}
    >
      <span className="position-slot__badge">{slot.position}</span>
      <select
        className="position-slot__select"
        value={value}
        onChange={(e) => onChange(slot.id, e.target.value)}
      >
        <option value="">– frei –</option>
        {players.map((player) => (
          <option key={player.id} value={player.id}>
            {player.number ? `${player.number} ` : ''}
            {player.name || '(unbenannt)'}
          </option>
        ))}
      </select>
    </div>
  );
}

export default PositionSlot;
