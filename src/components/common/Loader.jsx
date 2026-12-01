export default function Loader({ label = 'Loading' }) {
  return <div role="status" className="p-6 text-center text-sm text-neutral-500">{label}…</div>;
}
