export default function CardContent({ className = '', children }) {
  return <div className={`px-4 pb-4 pt-5 sm:px-6 sm:pb-6 ${className}`}>{children}</div>;
}
