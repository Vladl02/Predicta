// Hardcoded until the Go API exists. Replace with /api/users, /api/leaderboard, /api/me ...

export const STARTING_POINTS = 1000

export const users = [
  { id: 1, name: 'Maria Dobre', username: 'maria.dobre', email: 'maria.dobre@predicta.ro', role: 'admin', status: 'active', visibility: 'public', points: 1000, profit: 0, correct: 0, total: 0, joinedAt: '2026-09-01', balance: 1000 },
  { id: 2, name: 'Andrei Popescu', username: 'andrei.p', email: 'andrei.popescu@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 3558, profit: 2558, correct: 23, total: 36, joinedAt: '2026-09-12',
    bio: 'Student la Informatică, Iași. Urmăresc economia și fotbalul românesc. Îmi place să pariez împotriva consensului.', balance: 1248, followers: 34, following: 12 },
  { id: 3, name: 'Ioana Marinescu', username: 'ioana.m', email: 'ioana.m@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 12240, profit: 11240, correct: 51, total: 65, joinedAt: '2026-09-03' },
  { id: 4, name: 'Radu Tănase', username: 'radu.t', email: 'radu.tanase@exemplu.ro', role: 'member', status: 'active', visibility: 'private', points: 10815, profit: 9815, correct: 43, total: 58, joinedAt: '2026-09-03' },
  { id: 5, name: 'Elena Pop', username: 'elena.p', email: 'elena.pop@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 9102, profit: 8102, correct: 40, total: 56, joinedAt: '2026-09-05' },
  { id: 6, name: 'George Dumitru', username: 'george99', email: 'george.d@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 8430, profit: 7430, correct: 33, total: 48, joinedAt: '2026-09-06' },
  { id: 7, name: 'Mihai Ionescu', username: 'mihai.ionescu', email: 'mihai.i@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 7977, profit: 6977, correct: 38, total: 57, joinedAt: '2026-09-08' },
  { id: 8, name: 'Ana Constantin', username: 'ana_c', email: 'ana.c@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 7512, profit: 6512, correct: 28, total: 40, joinedAt: '2026-09-10' },
  { id: 9, name: 'Cristian Barbu', username: 'cristi.b', email: 'cristi.b@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 6890, profit: 5890, correct: 30, total: 46, joinedAt: '2026-09-11' },
  { id: 10, name: 'Laura Stan', username: 'laura.s', email: 'laura.s@exemplu.ro', role: 'member', status: 'active', visibility: 'private', points: 6204, profit: 5204, correct: 25, total: 38, joinedAt: '2026-09-18' },
  { id: 11, name: 'Vlad Munteanu', username: 'vlad_m', email: 'vlad.m@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 5880, profit: 4880, correct: 31, total: 50, joinedAt: '2026-09-25' },
  { id: 12, name: 'Diana Nistor', username: 'diana.n', email: 'diana.n@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 5615, profit: 4615, correct: 23, total: 36, joinedAt: '2026-10-01' },
  { id: 13, name: 'Bogdan Ilie', username: 'bogdan.i', email: 'bogdan.i@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 5140, profit: 4140, correct: 22, total: 37, joinedAt: '2026-10-02' },
  { id: 14, name: 'Sorina Lazăr', username: 'sorina.l', email: 'sorina.l@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 4870, profit: 3870, correct: 19, total: 31, joinedAt: '2026-10-04' },
  { id: 15, name: 'Tudor Matei', username: 'tudor.m', email: 'tudor.m@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 4512, profit: 3512, correct: 21, total: 35, joinedAt: '2026-10-07' },
  { id: 16, name: 'Alina Grigore', username: 'alina.g', email: 'alina.g@exemplu.ro', role: 'member', status: 'active', visibility: 'private', points: 4230, profit: 3230, correct: 17, total: 29, joinedAt: '2026-10-09' },
  { id: 17, name: 'Paul Neagu', username: 'paul.n', email: 'paul.n@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 3990, profit: 2990, correct: 18, total: 33, joinedAt: '2026-10-12' },
  { id: 18, name: 'Irina Toma', username: 'irina.t', email: 'irina.t@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 3712, profit: 2712, correct: 16, total: 27, joinedAt: '2026-10-15' },
  { id: 19, name: 'Ștefan Rusu', username: 'stefan.r', email: 'stefan.r@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 2940, profit: 1940, correct: 14, total: 26, joinedAt: '2026-10-20' },
  { id: 20, name: 'Oana Pavel', username: 'oana.p', email: 'oana.p@exemplu.ro', role: 'member', status: 'active', visibility: 'public', points: 2310, profit: 1310, correct: 11, total: 22, joinedAt: '2026-11-02' },
  { id: 21, name: 'bot_xyz77', username: 'bot_xyz77', email: 'x77@mail-temp.net', role: 'member', status: 'suspended', visibility: 'public', points: 1000, profit: 0, correct: 0, total: 0, joinedAt: '2026-12-02' },
]

// The logged-in member used by the mock login (see AuthContext).
export const demoMember = users.find((u) => u.username === 'andrei.p')
export const demoAdmin = users.find((u) => u.role === 'admin')

export const getUser = (username) => users.find((u) => u.username === username)

export const leaderboard = users
  .filter((u) => u.role === 'member' && u.status === 'active')
  .sort((a, b) => b.points - a.points)

export const followRequests = [
  { username: 'ioana.m', name: 'Ioana Marinescu' },
  { username: 'diana.n', name: 'Diana Nistor' },
]
