export function ChoiceRow({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="field choice-field">
      <legend>{legend}</legend>
      <div className="seg" role="presentation">
        {options.map((opt) => (
          <label key={opt.value} className={value === opt.value ? "seg-opt on" : "seg-opt"}>
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
