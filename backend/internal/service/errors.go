package service

import (
	"errors"

	"predicta-backend/internal/store"
)

// Erori descoperite de regulile aplicației.
var (
	ErrWrongPassword        = errors.New("Parola e greșită")
	ErrWrongConfirmPassword = errors.New("Parola de confirmare e greșită")
	ErrWeakPassword         = errors.New("Parola nu respectă regulile de formatare necesare")
	ErrInvalidName          = errors.New("Name doesn't respect the fomating rules")
	ErrInvalidUsername      = errors.New("Username-ul nu respecta formatarea")
	ErrInvalidCredentials   = errors.New("Credențiale invalide")
	ErrInvalidEmail         = errors.New("Emailul nu este valid")
)

// Erori din store de care are nevoie și api.
// Sunt aceleași valori, ca api să importe doar service.
var (
	ErrNotFound      = store.ErrNotFound
	ErrUsernameTaken = store.ErrUsernameTaken
	ErrEmailTaken    = store.ErrEmailTaken
	ErrForbidden     = errors.New("acces interzis")
)
