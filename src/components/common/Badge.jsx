export default function Badge({ children, className = '' }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] ${className}`}>{children}</span>;
}
