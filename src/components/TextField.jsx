// Контрольоване текстове поле: значення приходить ззовні (value), зміни йдуть назовні (onChange).
export default function TextField({ label, value, placeholder, onChange }) {
  return (
    <label className="grid w-full gap-1.5 sm:w-auto">
      <span className="text-sm font-medium leading-none">{label}</span>
      <input
        type="search"
        className="h-9 w-full min-w-48 rounded-md border border-input bg-background px-3 shadow-xs"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
