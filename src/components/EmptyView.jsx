import Card from './Card.jsx';

export default function EmptyView() {
  return (
    <Card className="p-8 text-center text-muted-foreground">
      <p>Даних немає.</p>
    </Card>
  );
}
