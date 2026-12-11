export default function Card({ as: Tag = 'section', className = '', children }) {
  return (
    <Tag className={`rounded-xl border bg-card text-foreground shadow-sm ${className}`}>
      {children}
    </Tag>
  );
}
