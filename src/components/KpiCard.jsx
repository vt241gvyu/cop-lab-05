import Card from './Card.jsx';

export default function KpiCard({ label, value, unit }) {
  return (
    <Card as="article" className="grid gap-2 p-5 shadow-none">
      <p className="text-sm font-medium">{label}</p>
      <p className="text-3xl font-bold tracking-tight tabular-nums">
        {value} <span className="text-sm font-normal tracking-normal text-muted-foreground">{unit}</span>
      </p>
    </Card>
  );
}
