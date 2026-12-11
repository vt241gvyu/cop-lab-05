import BackLink from './BackLink.jsx';
import Card from './Card.jsx';

// Повідомлення "не знайдено" і посилання на головну.
export default function NotFoundView({ title, children }) {
  return (
    <Card className="grid justify-items-center gap-4 p-8 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-muted-foreground">{children}</p>
      <BackLink />
    </Card>
  );
}
