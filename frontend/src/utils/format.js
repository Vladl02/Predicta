const numberFmt = new Intl.NumberFormat('ro-RO')
const dateFmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatNumber = (n) => numberFmt.format(n)
export const formatPoints = (n) => `${numberFmt.format(n)} pct`
export const formatDate = (iso) => dateFmt.format(new Date(iso))

export const initials = (name) =>
  name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

export const paginate = (items, page, pageSize) => items.slice((page - 1) * pageSize, page * pageSize)

export const todayISO = () => new Date().toISOString().slice(0, 10)

// Evenly spaced short date labels for the last `days` days, e.g. ["18 nov.", ..., "18 dec."].
export function recentDateLabels(days = 30, count = 4) {
  const fmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short' })
  return Array.from({ length: count }, (_, k) => {
    const d = new Date()
    d.setDate(d.getDate() - days + Math.round((k * days) / (count - 1)))
    return fmt.format(d)
  })
}
