# Predicta - Backend

API REST pentru aplicatia Predicta, scris in Go (Gin + GORM + SQLite).

## Cerinte
- Go 1.22+
- SQLite

## Rulare locala

Din folderul `backend/`:

```bash
# Prima pornire (creeaza tabelele si incarca datele de test)
RUN_SEED=true go run ./cmd/api

# Pornirile ulterioare
go run ./cmd/api

# Structura
<BS>backend/
  cmd/api/main.go          intrare + pornire server + inregistrare rute
  internal/
    config/                initializare SQLite si seed
    models/                modele GORM pentru toate tabelele + constante
    handlers/              handlere HTTP 
  migrations/              schema SQL initiala + seed.sql cu date de test
  predicta.db              baza de date SQLite (generata local la pornire)
