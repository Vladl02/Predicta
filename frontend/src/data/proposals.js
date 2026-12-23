// Hardcoded question proposals. Replace with GET /api/proposals.

// status: draft | pending | approved | rejected
export const proposals = [
  { id: 1, author: 'andrei.p', category: 'Economie', status: 'pending', decidesAt: '2028-03-31',
    question: 'Va trece PIB-ul României de 400 mld. € în 2027?',
    rules: 'Se rezolvă pe baza primei estimări anuale publicate de INS pentru 2027, convertită la cursul mediu BNR.' },
  { id: 2, author: 'laura.s', category: 'Politică', status: 'pending', decidesAt: '2027-07-01',
    question: 'Va fi deschisă autostrada A7 între Ploiești și Buzău până la 1 iulie 2027?',
    rules: 'DA dacă CNAIR anunță deschiderea circulației pe întregul tronson până la data limită.' },
  { id: 3, author: 'george99', category: 'Sport', status: 'pending', decidesAt: '2027-06-10',
    question: 'Va promova Rapid în grupa principală a unei cupe europene în 2027?',
    rules: 'DA dacă Rapid ajunge în faza principală (grupe/ligă) a UCL, UEL sau UECL în sezonul 2027–28.' },
  { id: 4, author: 'andrei.p', category: 'Sport', status: 'approved', decidesAt: '2027-05-20',
    question: 'Va câștiga U Cluj Cupa României 2026–27?', rules: 'DA dacă U Cluj câștigă finala Cupei României.' },
  { id: 5, author: 'andrei.p', category: 'Meteo', status: 'rejected', decidesAt: '2027-03-01',
    question: 'Va fi iarna 2026–27 cea mai caldă din istorie?', rules: '—',
    rejectReason: '„Cea mai caldă” nu are o sursă și o metodă de măsurare clare. Reformulează cu o stație ANM și o temperatură medie.' },
]

export const proposalStatusLabels = {
  draft: 'Ciornă',
  pending: 'În așteptare',
  approved: 'Aprobată',
  rejected: 'Respinsă',
}
