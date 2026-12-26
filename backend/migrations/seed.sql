
-- Seed idempotent facut cu ai
-- 
-- =====================================================================
-- 1. CATEGORII (7) — din markets.js
-- =====================================================================
INSERT OR IGNORE INTO categories (id, name, slug, description) VALUES
    (1, 'Sport',      'sport',      'Fotbal, tenis și alte competiții sportive.'),
    (2, 'Economie',   'economie',   'Inflație, dobânzi, curs valutar și piețe financiare.'),
    (3, 'Tehnologie', 'tehnologie', 'Produse tech, lansări hardware și software.'),
    (4, 'Politică',   'politica',   'Decizii guvernamentale, buget și legislație.'),
    (5, 'Cultură',    'cultura',    'Filme, concerte și evenimente culturale.'),
    (6, 'Știință',    'stiinta',    'Spațiu, cercetare și descoperiri științifice.'),
    (7, 'Meteo',      'meteo',      'Prognoze și fenomene meteorologice.');

-- =====================================================================
-- 2. UTILIZATORI (21) — din users.js
-- Notă: înlocuiește password_hash cu un hash bcrypt real generat în Go
-- înainte să testezi login-ul.
-- Punctele sunt în sutimi: 1000 pct = 100000.
-- =====================================================================
INSERT OR IGNORE INTO users (
    id, name, username, email, password_hash,
    role, status, visibility, bio, balance,
    correct_predictions, total_predictions, created_at
) VALUES
    (1,  'Maria Dobre',     'maria.dobre',   'maria.dobre@predicta.ro',   '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'admin',  'active',    'public',  '', 100000,  0,  0, '2026-09-01T09:00:00Z'),
    (2,  'Andrei Popescu',  'andrei.p',      'andrei.popescu@exemplu.ro', '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  'Student la Informatică, Iași. Urmăresc economia și fotbalul românesc. Îmi place să pariez împotriva consensului.', 124800, 23, 36, '2026-09-12T09:00:00Z'),
    (3,  'Ioana Marinescu', 'ioana.m',       'ioana.m@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 1224000, 51, 65, '2026-09-03T09:00:00Z'),
    (4,  'Radu Tănase',     'radu.t',        'radu.tanase@exemplu.ro',    '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'private', '', 1081500, 43, 58, '2026-09-03T11:00:00Z'),
    (5,  'Elena Pop',       'elena.p',       'elena.pop@exemplu.ro',      '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 910200,  40, 56, '2026-09-05T09:00:00Z'),
    (6,  'George Dumitru',  'george99',      'george.d@exemplu.ro',       '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 843000,  33, 48, '2026-09-06T09:00:00Z'),
    (7,  'Mihai Ionescu',   'mihai.ionescu', 'mihai.i@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 797700,  38, 57, '2026-09-08T09:00:00Z'),
    (8,  'Ana Constantin',  'ana_c',         'ana.c@exemplu.ro',          '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 751200,  28, 40, '2026-09-10T09:00:00Z'),
    (9,  'Cristian Barbu',  'cristi.b',      'cristi.b@exemplu.ro',       '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 689000,  30, 46, '2026-09-11T09:00:00Z'),
    (10, 'Laura Stan',      'laura.s',       'laura.s@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'private', '', 620400,  25, 38, '2026-09-18T09:00:00Z'),
    (11, 'Vlad Munteanu',   'vlad_m',        'vlad.m@exemplu.ro',         '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 588000,  31, 50, '2026-09-25T09:00:00Z'),
    (12, 'Diana Nistor',    'diana.n',       'diana.n@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 561500,  23, 36, '2026-10-01T09:00:00Z'),
    (13, 'Bogdan Ilie',     'bogdan.i',      'bogdan.i@exemplu.ro',       '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 514000,  22, 37, '2026-10-02T09:00:00Z'),
    (14, 'Sorina Lazăr',    'sorina.l',      'sorina.l@exemplu.ro',       '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 487000,  19, 31, '2026-10-04T09:00:00Z'),
    (15, 'Tudor Matei',     'tudor.m',       'tudor.m@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 451200,  21, 35, '2026-10-07T09:00:00Z'),
    (16, 'Alina Grigore',   'alina.g',       'alina.g@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'private', '', 423000,  17, 29, '2026-10-09T09:00:00Z'),
    (17, 'Paul Neagu',      'paul.n',        'paul.n@exemplu.ro',         '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 399000,  18, 33, '2026-10-12T09:00:00Z'),
    (18, 'Irina Toma',      'irina.t',       'irina.t@exemplu.ro',        '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 371200,  16, 27, '2026-10-15T09:00:00Z'),
    (19, 'Ștefan Rusu',     'stefan.r',      'stefan.r@exemplu.ro',       '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 294000,  14, 26, '2026-10-20T09:00:00Z'),
    (20, 'Oana Pavel',      'oana.p',        'oana.p@exemplu.ro',         '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'active',    'public',  '', 231000,  11, 22, '2026-11-02T09:00:00Z'),
    (21, 'bot_xyz77',       'bot_xyz77',     'x77@mail-temp.net',         '$2a$10$INLOCUIESTE_CU_HASH_BCRYPT_REAL', 'member', 'suspended', 'public',  '', 100000,   0,  0, '2026-12-02T09:00:00Z');

-- =====================================================================
-- 3. ÎNTREBĂRI / PIEȚE (16) — din markets.js
-- yes_price + no_price = 10000 (ex: 63% = 6300 / 3700)
-- volume_points = volume * 100
-- =====================================================================
INSERT OR IGNORE INTO questions (
    id, category_id, question, rules, source_url,
    status, outcome, yes_price, no_price, volume_points,
    rating_avg, rating_count,
    opens_at, closes_at, decides_at, resolved_at,
    created_by, resolved_by, created_at, updated_at
) VALUES
    (1,  2, 'Va scădea inflația anuală din România sub 5% în martie 2027?',
        'Se rezolvă cu DA dacă rata anuală a inflației pentru martie 2027, publicată de INS, este strict sub 5,0%. Altfel se rezolvă cu NU. Dacă INS nu publică datele până la 15 aprilie 2027, întrebarea poate fi marcată Incert și toate punctele sunt returnate.',
        NULL, 'open', NULL, 6300, 3700, 4892000, 4.6, 187,
        '2026-11-03T08:00:00Z', '2027-04-14T23:59:59Z', '2027-04-15T12:00:00Z', NULL,
        1, NULL, '2026-11-03T08:00:00Z', '2026-12-26T19:18:00Z'),

    (2,  1, 'Va câștiga FCSB titlul în SuperLiga 2026–27?',
        'Se rezolvă cu DA dacă FCSB termină pe locul 1 în clasamentul final al sezonului 2026–27 din SuperLiga României.',
        NULL, 'open', NULL, 4100, 5900, 3120400, 4.7, 212,
        '2026-07-12T08:00:00Z', '2027-05-25T23:59:59Z', '2027-05-26T22:00:00Z', NULL,
        1, NULL, '2026-07-12T08:00:00Z', '2026-12-26T12:00:00Z'),

    (3,  3, 'Va lansa Apple un iPhone pliabil până la 30 septembrie 2027?',
        'Se rezolvă cu DA dacă Apple anunță oficial și deschide precomenzile pentru un iPhone pliabil până la 30 septembrie 2027.',
        NULL, 'open', NULL, 5800, 4200, 2287000, 4.5, 154,
        '2026-09-20T08:00:00Z', '2027-09-29T23:59:59Z', '2027-09-30T23:59:59Z', NULL,
        1, NULL, '2026-09-20T08:00:00Z', '2026-12-26T12:00:00Z'),

    (4,  2, 'Va fi dobânda BNR sub 6% la 1 aprilie 2027?',
        'Se rezolvă cu DA dacă rata dobânzii de politică monetară publicată de BNR valabilă la 1 aprilie 2027 este strict sub 6,00%.',
        NULL, 'open', NULL, 3400, 6600, 1811500, 4.4, 143,
        '2026-10-02T08:00:00Z', '2027-03-31T23:59:59Z', '2027-04-01T12:00:00Z', NULL,
        1, NULL, '2026-10-02T08:00:00Z', '2026-12-26T12:00:00Z'),

    (5,  7, 'Va ninge în București în ziua de Crăciun 2026?',
        'Se rezolvă cu DA dacă ANM consemnează precipitații sub formă de ninsoare la stația București-Băneasa pe 25 decembrie 2026.',
        NULL, 'open', NULL, 3800, 6200, 964000, 4.2, 88,
        '2026-11-25T08:00:00Z', '2026-12-24T23:59:59Z', '2026-12-25T23:59:59Z', NULL,
        1, NULL, '2026-11-25T08:00:00Z', '2026-12-24T20:00:00Z'),

    (6,  2, 'Va depăși Bitcoin 150.000 $ până la 31 martie 2027?',
        'Se rezolvă cu DA dacă prețul BTC/USD atinge sau depășește 150.000 USD pe un exchange major de referință înainte de 31 martie 2027, 23:59 UTC.',
        NULL, 'open', NULL, 2700, 7300, 2739000, 4.1, 164,
        '2026-08-14T08:00:00Z', '2027-03-30T23:59:59Z', '2027-03-31T23:59:59Z', NULL,
        1, NULL, '2026-08-14T08:00:00Z', '2026-12-26T12:00:00Z'),

    (7,  4, 'Va adopta România moneda euro înainte de 2030?',
        'Se rezolvă cu DA dacă euro devine monedă oficială în România cel târziu la 31 decembrie 2029.',
        NULL, 'open', NULL, 900, 9100, 1200800, 3.9, 120,
        '2026-06-01T08:00:00Z', '2029-12-30T23:59:59Z', '2029-12-31T23:59:59Z', NULL,
        1, NULL, '2026-06-01T08:00:00Z', '2026-12-26T12:00:00Z'),

    (8,  1, 'Va ajunge un român în sferturi la Australian Open 2027?',
        'Se rezolvă cu DA dacă cel puțin un sportiv care reprezintă România ajunge în sferturile de finală la simplu (masculin sau feminin).',
        NULL, 'open', NULL, 2200, 7800, 1455200, 4.4, 98,
        '2026-11-10T08:00:00Z', '2027-01-31T23:59:59Z', '2027-02-01T12:00:00Z', NULL,
        1, NULL, '2026-11-10T08:00:00Z', '2026-12-26T12:00:00Z'),

    (9,  2, 'Va depăși cursul EUR/RON 5,20 până la 1 martie 2027?',
        'Se rezolvă cu DA dacă cel puțin un curs oficial zilnic BNR EUR/RON publicat până la 1 martie 2027 depășește 5,2000.',
        NULL, 'open', NULL, 4700, 5300, 2031000, 4.3, 121,
        '2026-10-15T08:00:00Z', '2027-02-28T23:59:59Z', '2027-03-01T14:00:00Z', NULL,
        1, NULL, '2026-10-15T08:00:00Z', '2026-12-26T12:00:00Z'),

    (10, 5, 'Va avea „Dune: Partea a treia” peste 1 mld $ încasări?',
        'Se rezolvă cu DA dacă încasările globale la box office depășesc 1.000.000.000 USD până la 15 martie 2027.',
        NULL, 'open', NULL, 6100, 3900, 1140200, 4.0, 77,
        '2026-09-05T08:00:00Z', '2027-03-14T23:59:59Z', '2027-03-15T23:59:59Z', NULL,
        1, NULL, '2026-09-05T08:00:00Z', '2026-12-26T12:00:00Z'),

    (11, 6, 'Va lansa SpaceX Starship pe orbită cu echipaj în 2027?',
        'Se rezolvă cu DA dacă un zbor Starship cu cel puțin un astronaut la bord realizează cel puțin o orbită completă în 2027.',
        NULL, 'open', NULL, 1800, 8200, 881000, 3.8, 69,
        '2026-08-30T08:00:00Z', '2027-12-30T23:59:59Z', '2027-12-31T23:59:59Z', NULL,
        1, NULL, '2026-08-30T08:00:00Z', '2026-12-26T12:00:00Z'),

    (12, 1, 'Va termina CFR Cluj sezonul regulat pe podium?',
        'Se rezolvă cu DA dacă CFR Cluj ocupă locurile 1, 2 sau 3 la finalul sezonului regulat al SuperLigii 2026–27.',
        NULL, 'open', NULL, 5500, 4500, 890400, 4.2, 76,
        '2026-08-01T08:00:00Z', '2027-03-15T23:59:59Z', '2027-03-16T22:00:00Z', NULL,
        1, NULL, '2026-08-01T08:00:00Z', '2026-12-26T12:00:00Z'),

    (13, 2, 'Va depăși cursul EUR/RON 5,10 în noiembrie 2026?',
        'Se rezolvă cu DA dacă un curs oficial BNR EUR/RON din noiembrie 2026 depășește 5,1000.',
        NULL, 'closed', NULL, 2200, 7800, 1588000, 4.0, 91,
        '2026-09-01T08:00:00Z', '2026-11-30T23:59:59Z', '2026-12-01T14:00:00Z', NULL,
        1, NULL, '2026-09-01T08:00:00Z', '2026-11-30T23:59:59Z'),

    (14, 4, 'Va adopta Parlamentul bugetul 2027 până la 5 decembrie?',
        'Se rezolvă cu DA dacă legea bugetului de stat pentru 2027 este adoptată prin vot final de Parlament cel târziu la 5 decembrie 2026.',
        NULL, 'closed', NULL, 7100, 2900, 941200, 3.7, 54,
        '2026-10-20T08:00:00Z', '2026-12-04T23:59:59Z', '2026-12-05T23:59:59Z', NULL,
        1, NULL, '2026-10-20T08:00:00Z', '2026-12-04T23:59:59Z'),

    (15, 1, 'Va câștiga România meciul cu Bosnia din noiembrie?',
        'Se rezolvă cu DA dacă naționala României obține victoria în timp regulamentar.',
        NULL, 'resolved', 'yes', 10000, 0, 2512000, 4.3, 133,
        '2026-10-01T08:00:00Z', '2026-11-18T19:45:00Z', '2026-11-18T22:00:00Z', '2026-11-18T22:00:00Z',
        1, 1, '2026-10-01T08:00:00Z', '2026-11-18T22:00:00Z'),

    (16, 5, 'Va avea loc concertul Coldplay de pe Arena Națională?',
        'Dacă evenimentul este anulat sau amânat fără o dată fermă în 2026, piața se poate marca Incert.',
        NULL, 'uncertain', NULL, 5000, 5000, 630000, 3.5, 40,
        '2026-08-10T08:00:00Z', '2026-11-14T23:59:59Z', '2026-11-15T23:59:59Z', '2026-11-16T09:00:00Z',
        1, 1, '2026-08-10T08:00:00Z', '2026-11-16T09:00:00Z');

-- =====================================================================
-- 4. PROPUNERI DE ÎNTREBĂRI (6) — 5 din proposals.js + 1 ciornă (draft)
-- =====================================================================
INSERT OR IGNORE INTO question_proposals (
    id, user_id, category_id, question, rules, source_url, decides_at,
    status, reviewed_by, reject_reason, created_question_id, reviewed_at, created_at
) VALUES
    (1, 2, 2, 'Va trece PIB-ul României de 400 mld. € în 2027?',
        'Se rezolvă pe baza primei estimări anuale publicate de INS pentru 2027, convertită la cursul mediu BNR.',
        NULL, '2028-03-31T23:59:59Z', 'pending', NULL, '', NULL, NULL, '2026-12-10T10:00:00Z'),

    (2, 10, 4, 'Va fi deschisă autostrada A7 între Ploiești și Buzău până la 1 iulie 2027?',
        'DA dacă CNAIR anunță deschiderea circulației pe întregul tronson până la data limită.',
        NULL, '2027-07-01T23:59:59Z', 'pending', NULL, '', NULL, NULL, '2026-12-12T11:30:00Z'),

    (3, 6, 1, 'Va promova Rapid în grupa principală a unei cupe europene în 2027?',
        'DA dacă Rapid ajunge în faza principală (grupe/ligă) a UCL, UEL sau UECL în sezonul 2027–28.',
        NULL, '2027-06-10T23:59:59Z', 'pending', NULL, '', NULL, NULL, '2026-12-14T15:00:00Z'),

    (4, 2, 1, 'Va câștiga U Cluj Cupa României 2026–27?',
        'DA dacă U Cluj câștigă finala Cupei României.',
        NULL, '2027-05-20T23:59:59Z', 'approved', 1, '', NULL, '2026-12-01T10:00:00Z', '2026-11-28T09:00:00Z'),

    (5, 2, 7, 'Va fi iarna 2026–27 cea mai caldă din istorie?',
        '—',
        NULL, '2027-03-01T23:59:59Z', 'rejected', 1,
        '„Cea mai caldă” nu are o sursă și o metodă de măsurare clare. Reformulează cu o stație ANM și o temperatură medie.',
        NULL, '2026-12-03T14:30:00Z', '2026-11-29T18:00:00Z'),

    (6, 2, 3, 'Va atinge Go versiunea 1.30 înainte de finalul lui 2027?',
        'Ciornă în lucru — de adăugat regula oficială și sursa go.dev.',
        NULL, '2027-12-31T23:59:59Z', 'draft', NULL, '', NULL, NULL, '2026-12-20T16:00:00Z');

-- =====================================================================
-- 5. TRANZACȚII / TRADES (16) — portfolio.js (1–11) + recentTrades (12–16)
-- total_amount = qty * unit_price (în sutimi)
-- =====================================================================
INSERT OR IGNORE INTO trades (
    id, user_id, question_id, type, side, qty, unit_price, total_amount, created_at
) VALUES
    -- Istoricul lui andrei.p (portfolio.js)
    (1,  2, 1,  'buy',  'yes', 20, 5200, 104000, '2026-12-06T16:30:00Z'),
    (2,  2, 2,  'buy',  'no',  15, 5700,  85500, '2026-12-05T11:00:00Z'),
    (3,  2, 6,  'sell', 'yes', 10, 3100,  31000, '2026-12-02T14:10:00Z'),
    (4,  2, 15, 'buy',  'yes', 30, 4400, 132000, '2026-11-10T18:00:00Z'),
    (5,  2, 3,  'buy',  'yes', 12, 3500,  42000, '2026-11-21T13:20:00Z'),
    (6,  2, 16, 'buy',  'no',   8, 2000,  16000, '2026-11-15T16:45:00Z'),
    (7,  2, 4,  'buy',  'no',  25, 6200, 155000, '2026-11-09T12:15:00Z'),
    (8,  2, 13, 'buy',  'no',  18, 4800,  86400, '2026-11-01T15:00:00Z'),
    (9,  2, 9,  'buy',  'no',  12, 5000,  60000, '2026-10-28T14:00:00Z'),
    (10, 2, 6,  'buy',  'yes', 20, 2400,  48000, '2026-10-20T11:30:00Z'),
    (11, 2, 5,  'buy',  'yes',  6, 3000,  18000, '2026-10-11T10:00:00Z'),

    -- recentTrades pe întrebarea 1 (markets.js)
    (12, 5,  1, 'buy',  'yes', 25, 6300, 157500, '2026-12-26T19:18:00Z'),
    (13, 11, 1, 'sell', 'no',  10, 3700,  37000, '2026-12-26T19:06:00Z'),
    (14, 6,  1, 'buy',  'no',  40, 3600, 144000, '2026-12-26T18:20:00Z'),
    (15, 3,  1, 'buy',  'yes', 15, 6200,  93000, '2026-12-26T16:20:00Z'),
    (16, 9,  1, 'sell', 'yes',  5, 6100,  30500, '2026-12-26T14:20:00Z');

-- =====================================================================
-- 6. POZIȚII (10) — portfolio.js pentru andrei.p + poziții pe întrebarea 1
-- =====================================================================
INSERT OR IGNORE INTO positions (
    id, user_id, question_id, side, qty, total_cost, updated_at
) VALUES
    -- Pozițiile lui andrei.p (portfolio.js)
    (1,  2, 1, 'yes', 20, 104000, '2026-12-06T16:30:00Z'),
    (2,  2, 2, 'no',  15,  85500, '2026-12-05T11:00:00Z'),
    (3,  2, 4, 'no',  25, 155000, '2026-11-09T12:15:00Z'),
    (4,  2, 6, 'yes', 10,  31000, '2026-12-02T14:10:00Z'),
    (5,  2, 9, 'no',  12,  60000, '2026-10-28T14:00:00Z'),

    -- Pozițiile autorilor comentariilor (radu.t nu are poziție, ca în markets.js)
    (6,  7, 1, 'yes', 15,  90000, '2026-12-25T10:00:00Z'),
    (7,  8, 1, 'no',  10,  38000, '2026-12-25T12:00:00Z'),

    -- Poziții pentru cumpărătorii din recentTrades pe întrebarea 1
    (8,  5, 1, 'yes', 25, 157500, '2026-12-26T19:18:00Z'),
    (9,  6, 1, 'no',  40, 144000, '2026-12-26T18:20:00Z'),
    (10, 3, 1, 'yes', 15,  93000, '2026-12-26T16:20:00Z');

-- =====================================================================
-- 7. REGISTRU PUNCTE / POINT_TRANSACTIONS (17)
-- Soldul cumulativ al lui andrei.p pornește de la 0 și ajunge exact la 124800.
-- =====================================================================
INSERT OR IGNORE INTO point_transactions (
    id, user_id, type, amount, balance_after, question_id, trade_id, note, created_at
) VALUES
    (1,  1,  'signup_bonus',  100000, 100000, NULL, NULL, 'Bonus de bun venit',                         '2026-09-01T09:00:00Z'),
    (2,  21, 'signup_bonus',  100000, 100000, NULL, NULL, 'Bonus de bun venit',                         '2026-12-02T09:00:00Z'),

    (3,  2,  'signup_bonus',  100000, 100000, NULL, NULL, 'Bonus de bun venit',                         '2026-09-12T09:00:00Z'),
    (4,  2,  'payout',        424700, 524700, NULL, NULL, 'Profit din piețe anterioare (seed demo)',    '2026-10-05T12:00:00Z'),
    (5,  2,  'trade_buy',     -18000, 506700, 5,    11,   'Cumpărare 6 DA @ 30',                        '2026-10-11T10:00:00Z'),
    (6,  2,  'trade_buy',     -48000, 458700, 6,    10,   'Cumpărare 20 DA @ 24',                       '2026-10-20T11:30:00Z'),
    (7,  2,  'trade_buy',     -60000, 398700, 9,    9,    'Cumpărare 12 NU @ 50',                       '2026-10-28T14:00:00Z'),
    (8,  2,  'trade_buy',     -86400, 312300, 13,   8,    'Cumpărare 18 NU @ 48',                       '2026-11-01T15:00:00Z'),
    (9,  2,  'trade_buy',    -155000, 157300, 4,    7,    'Cumpărare 25 NU @ 62',                       '2026-11-09T12:15:00Z'),
    (10, 2,  'trade_buy',    -132000,  25300, 15,   4,    'Cumpărare 30 DA @ 44',                       '2026-11-10T18:00:00Z'),
    (11, 2,  'trade_buy',     -16000,   9300, 16,   6,    'Cumpărare 8 NU @ 20',                        '2026-11-15T16:45:00Z'),
    (12, 2,  'refund',         16000,  25300, 16,   NULL, 'Rambursare piață marcată Incert',            '2026-11-16T09:00:00Z'),
    (13, 2,  'payout',        300000, 325300, 15,   NULL, 'Plată câștig: 30 DA @ 100',                  '2026-11-18T22:00:00Z'),
    (14, 2,  'trade_buy',     -42000, 283300, 3,    5,    'Cumpărare 12 DA @ 35',                       '2026-11-21T13:20:00Z'),
    (15, 2,  'trade_sell',     31000, 314300, 6,    3,    'Vânzare 10 DA @ 31',                         '2026-12-02T14:10:00Z'),
    (16, 2,  'trade_buy',     -85500, 228800, 2,    2,    'Cumpărare 15 NU @ 57',                       '2026-12-05T11:00:00Z'),
    (17, 2,  'trade_buy',    -104000, 124800, 1,    1,    'Cumpărare 20 DA @ 52',                       '2026-12-06T16:30:00Z');

-- =====================================================================
-- 8. ISTORIC PREȚURI (25) — suficient pentru graficele din UI
-- =====================================================================
INSERT OR IGNORE INTO price_history (
    id, question_id, yes_price, no_price, trigger_trade_id, recorded_at
) VALUES
    -- Întrebarea 1 (inflație: urcă de la 48% la 63%, change +15)
    (1,  1,  5000, 5000, NULL, '2026-11-03T08:00:00Z'),
    (2,  1,  4800, 5200, NULL, '2026-11-26T12:00:00Z'),
    (3,  1,  5100, 4900, NULL, '2026-12-01T12:00:00Z'),
    (4,  1,  5400, 4600, 1,    '2026-12-06T16:30:00Z'),
    (5,  1,  5800, 4200, NULL, '2026-12-15T12:00:00Z'),
    (6,  1,  6100, 3900, 16,   '2026-12-26T14:20:00Z'),
    (7,  1,  6200, 3800, 15,   '2026-12-26T16:20:00Z'),
    (8,  1,  6400, 3600, 14,   '2026-12-26T18:20:00Z'),
    (9,  1,  6300, 3700, 13,   '2026-12-26T19:06:00Z'),
    (10, 1,  6300, 3700, 12,   '2026-12-26T19:18:00Z'),

    -- Întrebarea 2 (FCSB: change -3, final 4100)
    (11, 2,  5000, 5000, NULL, '2026-07-12T08:00:00Z'),
    (12, 2,  4400, 5600, NULL, '2026-11-26T12:00:00Z'),
    (13, 2,  4300, 5700, 2,    '2026-12-05T11:00:00Z'),
    (14, 2,  4100, 5900, NULL, '2026-12-26T12:00:00Z'),

    -- Întrebarea 4 (BNR: change -5, final 3400)
    (15, 4,  5000, 5000, NULL, '2026-10-02T08:00:00Z'),
    (16, 4,  3900, 6100, NULL, '2026-11-26T12:00:00Z'),
    (17, 4,  3800, 6200, 7,    '2026-11-09T12:15:00Z'),
    (18, 4,  3400, 6600, NULL, '2026-12-26T12:00:00Z'),

    -- Întrebarea 15 (România - Bosnia: rezolvată DA)
    (19, 15, 5000, 5000, NULL, '2026-10-01T08:00:00Z'),
    (20, 15, 4400, 5600, 4,    '2026-11-10T18:00:00Z'),
    (21, 15, 6800, 3200, NULL, '2026-11-18T20:30:00Z'),
    (22, 15, 10000,   0, NULL, '2026-11-18T22:00:00Z'),

    -- Întrebarea 16 (Coldplay: incertă -> revine la 5000/5000)
    (23, 16, 5000, 5000, NULL, '2026-08-10T08:00:00Z'),
    (24, 16, 8000, 2000, 6,    '2026-11-15T16:45:00Z'),
    (25, 16, 5000, 5000, NULL, '2026-11-16T09:00:00Z');

-- =====================================================================
-- 9. RATINGURI (9) — eșantion pentru testarea endpoint-ului de rating
-- =====================================================================
INSERT OR IGNORE INTO ratings (id, user_id, question_id, score, created_at) VALUES
    (1, 2, 1, 5, '2026-11-05T10:00:00Z'),
    (2, 3, 1, 5, '2026-11-06T12:00:00Z'),
    (3, 5, 1, 4, '2026-11-07T14:00:00Z'),
    (4, 7, 1, 5, '2026-11-08T09:30:00Z'),
    (5, 2, 2, 5, '2026-11-12T11:00:00Z'),
    (6, 8, 2, 4, '2026-11-15T16:00:00Z'),
    (7, 3, 3, 4, '2026-11-20T18:00:00Z'),
    (8, 5, 4, 5, '2026-11-22T10:00:00Z'),
    (9, 2, 4, 4, '2026-11-25T13:00:00Z');

-- =====================================================================
-- 10. COMENTARII (4) — cele 3 din markets.js + 1 pe întrebarea 2
-- =====================================================================
INSERT OR IGNORE INTO comments (id, question_id, user_id, content, created_at) VALUES
    (1, 1, 7, 'Prognoza BNR din noiembrie dă 4,7% pentru T1 2027. Efectul de bază din plafonarea prețurilor la energie ajută mult.', '2026-12-26T17:20:00Z'),
    (2, 1, 8, 'Accizele cresc din ianuarie, iar prețurile la alimente sunt încă volatile. Cred că 5% e prea optimist.', '2026-12-26T14:20:00Z'),
    (3, 1, 4, 'Atenție la regulă: e „strict sub 5,0%”. Dacă iese fix 5,0% se rezolvă NU.', '2026-12-25T15:00:00Z'),
    (4, 2, 2, 'Programul din retur avantajează puțin FCSB, dar play-off-ul rămâne imprevizibil.', '2026-12-24T10:15:00Z');

-- =====================================================================
-- 11. FOLLOWS (6) — cererile pending din users.js + relații acceptate
-- =====================================================================
INSERT OR IGNORE INTO follows (id, requester_id, target_id, status, created_at) VALUES
    (1, 3,  2,  'pending',  '2026-12-24T10:00:00Z'),
    (2, 12, 2,  'pending',  '2026-12-25T14:00:00Z'),
    (3, 5,  2,  'accepted', '2026-10-02T09:00:00Z'),
    (4, 7,  2,  'accepted', '2026-10-05T11:30:00Z'),
    (5, 2,  3,  'accepted', '2026-09-20T15:00:00Z'),
    (6, 2,  11, 'accepted', '2026-10-10T18:00:00Z');
