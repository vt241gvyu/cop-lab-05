import Card from './Card.jsx';

export default function ErrorView({ message }) {
  return (
    <Card className="p-8 text-center text-destructive">
      <p role="alert">Не вдалося завантажити дані: {message}</p>
    </Card>
  );
}
