// Hardcoded until the Go API exists. Replace with GET /api/questions.

export const categories = ['Sport', 'Economie', 'Tehnologie', 'Politică', 'Cultură', 'Știință', 'Meteo']

// status: open | closed (waiting for result) | resolved | uncertain
export const markets = [
  {
    id: 1, category: 'Economie', status: 'open',
    question: 'Va scădea inflația anuală din România sub 5% în martie 2027?',
    yes: 63, change: 15, rating: 4.6, votes: 187, volume: 48920, volume24h: 3120,
    createdAt: '2026-11-03', decidesAt: '2027-04-15',
    rules: 'Se rezolvă cu DA dacă rata anuală a inflației pentru martie 2027, publicată de INS, este strict sub 5,0%. Altfel se rezolvă cu NU. Dacă INS nu publică datele până la 15 aprilie 2027, întrebarea poate fi marcată Incert și toate punctele sunt returnate.',
  },
  { id: 2, category: 'Sport', status: 'open', question: 'Va câștiga FCSB titlul în SuperLiga 2026–27?', yes: 41, change: -3, rating: 4.7, votes: 212, volume: 31204, volume24h: 1840, createdAt: '2026-07-12', decidesAt: '2027-05-26' },
  { id: 3, category: 'Tehnologie', status: 'open', question: 'Va lansa Apple un iPhone pliabil până la 30 septembrie 2027?', yes: 58, change: 2, rating: 4.5, votes: 154, volume: 22870, volume24h: 960, createdAt: '2026-09-20', decidesAt: '2027-09-30' },
  { id: 4, category: 'Economie', status: 'open', question: 'Va fi dobânda BNR sub 6% la 1 aprilie 2027?', yes: 34, change: -5, rating: 4.4, votes: 143, volume: 18115, volume24h: 1210, createdAt: '2026-10-02', decidesAt: '2027-04-01' },
  { id: 5, category: 'Meteo', status: 'open', question: 'Va ninge în București în ziua de Crăciun 2026?', yes: 38, change: 9, rating: 4.2, votes: 88, volume: 9640, volume24h: 2450, createdAt: '2026-11-25', decidesAt: '2026-12-25' },
  { id: 6, category: 'Economie', status: 'open', question: 'Va depăși Bitcoin 150.000 $ până la 31 martie 2027?', yes: 27, change: -1, rating: 4.1, votes: 164, volume: 27390, volume24h: 700, createdAt: '2026-08-14', decidesAt: '2027-03-31' },
  { id: 7, category: 'Politică', status: 'open', question: 'Va adopta România moneda euro înainte de 2030?', yes: 9, change: 0, rating: 3.9, votes: 120, volume: 12008, volume24h: 150, createdAt: '2026-06-01', decidesAt: '2029-12-31' },
  { id: 8, category: 'Sport', status: 'open', question: 'Va ajunge un român în sferturi la Australian Open 2027?', yes: 22, change: 4, rating: 4.4, votes: 98, volume: 14552, volume24h: 2010, createdAt: '2026-11-10', decidesAt: '2027-02-01' },
  { id: 9, category: 'Economie', status: 'open', question: 'Va depăși cursul EUR/RON 5,20 până la 1 martie 2027?', yes: 47, change: 6, rating: 4.3, votes: 121, volume: 20310, volume24h: 1730, createdAt: '2026-10-15', decidesAt: '2027-03-01' },
  { id: 10, category: 'Cultură', status: 'open', question: 'Va avea „Dune: Partea a treia” peste 1 mld $ încasări?', yes: 61, change: 3, rating: 4.0, votes: 77, volume: 11402, volume24h: 1390, createdAt: '2026-09-05', decidesAt: '2027-03-15' },
  { id: 11, category: 'Știință', status: 'open', question: 'Va lansa SpaceX Starship pe orbită cu echipaj în 2027?', yes: 18, change: -2, rating: 3.8, votes: 69, volume: 8810, volume24h: 1050, createdAt: '2026-08-30', decidesAt: '2027-12-31' },
  { id: 12, category: 'Sport', status: 'open', question: 'Va termina CFR Cluj sezonul regulat pe podium?', yes: 55, change: 1, rating: 4.2, votes: 76, volume: 8904, volume24h: 320, createdAt: '2026-08-01', decidesAt: '2027-03-16' },
  { id: 13, category: 'Economie', status: 'closed', question: 'Va depăși cursul EUR/RON 5,10 în noiembrie 2026?', yes: 22, change: 0, rating: 4.0, votes: 91, volume: 15880, volume24h: 0, createdAt: '2026-09-01', decidesAt: '2026-12-01' },
  { id: 14, category: 'Politică', status: 'closed', question: 'Va adopta Parlamentul bugetul 2027 până la 5 decembrie?', yes: 71, change: 0, rating: 3.7, votes: 54, volume: 9412, volume24h: 0, createdAt: '2026-10-20', decidesAt: '2026-12-05' },
  { id: 15, category: 'Sport', status: 'resolved', outcome: 'DA', question: 'Va câștiga România meciul cu Bosnia din noiembrie?', yes: 100, change: 0, rating: 4.3, votes: 133, volume: 25120, volume24h: 0, createdAt: '2026-10-01', decidesAt: '2026-11-18' },
  { id: 16, category: 'Cultură', status: 'uncertain', question: 'Va avea loc concertul Coldplay de pe Arena Națională?', yes: 50, change: 0, rating: 3.5, votes: 40, volume: 6300, volume24h: 0, createdAt: '2026-08-10', decidesAt: '2026-11-15' },
]

export const statusLabels = {
  open: 'Deschisă',
  closed: 'Închisă',
  resolved: 'Decisă',
  uncertain: 'Incertă',
}

export const getMarket = (id) => markets.find((m) => m.id === Number(id))

// Deterministic fake price history: ~30 days of stepped DA prices ending at `end`.
export function getPriceHistory(market, points = 240) {
  let seed = market.id * 9301
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  const start = Math.max(3, Math.min(97, market.yes - market.change))
  const series = []
  let v = start
  for (let i = 0; i < points; i++) {
    const target = start + (market.yes - start) * (i / points)
    if (rand() < 0.35) v += (target - v) * 0.2 + (rand() - 0.5) * 4
    series.push(Math.round(Math.max(1, Math.min(99, v))))
  }
  series[points - 1] = market.yes
  return series
}

export const recentTrades = [
  { user: 'elena.p', action: 'a cumpărat', qty: 25, side: 'DA', price: 63, when: '2 min' },
  { user: 'vlad_m', action: 'a vândut', qty: 10, side: 'NU', price: 37, when: '14 min' },
  { user: 'george99', action: 'a cumpărat', qty: 40, side: 'NU', price: 36, when: '1 h' },
  { user: 'ioana.m', action: 'a cumpărat', qty: 15, side: 'DA', price: 62, when: '3 h' },
  { user: 'cristi.b', action: 'a vândut', qty: 5, side: 'DA', price: 61, when: '5 h' },
]

export const comments = [
  { id: 1, user: 'mihai.ionescu', position: 'DA', when: 'acum 2 ore', text: 'Prognoza BNR din noiembrie dă 4,7% pentru T1 2027. Efectul de bază din plafonarea prețurilor la energie ajută mult.' },
  { id: 2, user: 'ana_c', position: 'NU', when: 'acum 5 ore', text: 'Accizele cresc din ianuarie, iar prețurile la alimente sunt încă volatile. Cred că 5% e prea optimist.' },
  { id: 3, user: 'radu.t', position: null, when: 'ieri', text: 'Atenție la regulă: e „strict sub 5,0%”. Dacă iese fix 5,0% se rezolvă NU.' },
]
