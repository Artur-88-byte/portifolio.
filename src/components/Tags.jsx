export default function Tags({ value }) {
  const list = String(value || '').split(',').map((t) => t.trim()).filter(Boolean)
  return list.map((t) => <span className="tag" key={t}>{t}</span>)
}
