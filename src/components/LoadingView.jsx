import Card from './Card.jsx';

export default function LoadingView() {
  return (
    <Card className="p-8 text-center text-muted-foreground">
      <p role="status">Завантаження даних World Bank...</p>
    </Card>
  );
}
