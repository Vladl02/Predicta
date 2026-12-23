// tone: green | red | blue | amber | gray | dark
export default function Pill({ tone = 'gray', children }) {
  return <span className={`pill pill-${tone}`}>{children}</span>
}
