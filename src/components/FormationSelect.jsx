function FormationSelect({ value, options, onChange }) {
  return (
    <label className="formation-select">
      Formation
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default FormationSelect;
