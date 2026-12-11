export default function SelectField({ label, value, options, onChange }) {
  return (
    <label className="grid w-full gap-1.5 sm:w-auto">
      <span className="text-sm font-medium leading-none">{label}</span>
      <select
        className="h-9 w-full min-w-48 cursor-pointer rounded-md border border-input bg-background px-3 shadow-xs"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
