
export function Card({ children, className = "" }: any) {
  return <div className={`border border-neutral-700 rounded-lg ${className}`}>{children}</div>;
}

export function CardHeader({ children }: any) {
  return <div className="p-4 border-b border-neutral-700">{children}</div>;
}

export function CardTitle({ children }: any) {
  return <h3 className="text-lg font-bold">{children}</h3>;
}

export function CardContent({ children }: any) {
  return <div className="p-4">{children}</div>;
}
