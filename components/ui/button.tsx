
export function Button({ children, className = "", onClick }: any) {
  return <button onClick={onClick} className={`px-4 py-2 rounded-lg font-semibold ${className}`}>{children}</button>;
}
