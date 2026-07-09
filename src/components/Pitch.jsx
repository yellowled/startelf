import PositionSlot from './PositionSlot';
import './Pitch.css';

function Pitch({ slots, onAssign }) {
  return (
    <div className="pitch">
      <svg className="pitch-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x="2" y="2" width="96" height="96" className="pitch-lines__stroke" />
        <line x1="2" y1="50" x2="98" y2="50" className="pitch-lines__stroke" />
        <circle cx="50" cy="50" r="9" className="pitch-lines__stroke" />
        <circle cx="50" cy="50" r="0.6" className="pitch-lines__spot" />

        {/* attacking end (top) */}
        <rect x="21" y="2" width="58" height="16" className="pitch-lines__stroke" />
        <rect x="36" y="2" width="28" height="6" className="pitch-lines__stroke" />
        <circle cx="50" cy="13" r="0.6" className="pitch-lines__spot" />
        <path d="M 41 18 A 9 9 0 0 0 59 18" className="pitch-lines__stroke" />

        {/* goalkeeper end (bottom) */}
        <rect x="21" y="82" width="58" height="16" className="pitch-lines__stroke" />
        <rect x="36" y="92" width="28" height="6" className="pitch-lines__stroke" />
        <circle cx="50" cy="87" r="0.6" className="pitch-lines__spot" />
        <path d="M 41 82 A 9 9 0 0 1 59 82" className="pitch-lines__stroke" />
      </svg>

      {slots.map(({ slot, value, players }) => (
        <PositionSlot
          key={slot.id}
          slot={slot}
          value={value}
          players={players}
          onChange={onAssign}
        />
      ))}
    </div>
  );
}

export default Pitch;
