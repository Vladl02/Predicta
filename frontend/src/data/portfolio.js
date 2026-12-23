// Hardcoded portfolio of the demo member. Replace with GET /api/users/:username/portfolio.

export const positions = [
  { marketId: 1, side: 'DA', qty: 20, avgPrice: 52 },
  { marketId: 2, side: 'NU', qty: 15, avgPrice: 57 },
  { marketId: 4, side: 'NU', qty: 25, avgPrice: 62 },
  { marketId: 6, side: 'DA', qty: 10, avgPrice: 31 },
  { marketId: 9, side: 'NU', qty: 12, avgPrice: 50 },
]

// type: buy | sell ; result: open | won | lost | refunded
export const transactions = [
  { id: 1, date: '2026-12-06', marketId: 1, type: 'buy', side: 'DA', qty: 20, price: 52, result: 'open' },
  { id: 2, date: '2026-12-05', marketId: 2, type: 'buy', side: 'NU', qty: 15, price: 57, result: 'open' },
  { id: 3, date: '2026-12-02', marketId: 6, type: 'sell', side: 'DA', qty: 10, price: 31, result: 'open' },
  { id: 4, date: '2026-11-28', marketId: 15, type: 'buy', side: 'DA', qty: 30, price: 44, result: 'won' },
  { id: 5, date: '2026-11-21', marketId: 3, type: 'buy', side: 'DA', qty: 12, price: 35, result: 'lost' },
  { id: 6, date: '2026-11-15', marketId: 16, type: 'buy', side: 'NU', qty: 8, price: 20, result: 'refunded' },
  { id: 7, date: '2026-11-09', marketId: 4, type: 'buy', side: 'NU', qty: 25, price: 62, result: 'open' },
  { id: 8, date: '2026-11-01', marketId: 13, type: 'buy', side: 'NU', qty: 18, price: 48, result: 'won' },
  { id: 9, date: '2026-10-28', marketId: 9, type: 'buy', side: 'NU', qty: 12, price: 50, result: 'open' },
  { id: 10, date: '2026-10-20', marketId: 6, type: 'buy', side: 'DA', qty: 20, price: 24, result: 'open' },
  { id: 11, date: '2026-10-11', marketId: 5, type: 'buy', side: 'DA', qty: 6, price: 30, result: 'open' },
]

export const resultLabels = {
  open: 'Deschisă',
  won: 'Câștigat',
  lost: 'Pierdut',
  refunded: 'Incert · rambursat',
}
