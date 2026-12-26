package service

import "errors"

var (
	ErrNotFound             = errors.New("User-ul nu exista")
	ErrUsernameTaken        = errors.New("Username-ul a fost deja luat")
	ErrWrongPassword        = errors.New("Parola e greșită")
	ErrWrongConfirmPassword = errors.New("Parola de confirmare e greșită")
	ErrWeakPassword         = errors.New("Parola nu respectă regulile de formatare necesare")
	ErrInvalidName          = errors.New("Name doesn't respect the fomating rules")
	ErrInvalidUsername      = errors.New("Username-ul nu respecta formatarea")
	ErrInvalidCredentials   = errors.New("Credențiale invalide")
	ErrInvalidEmail         = errors.New("Emailul nu este valid")
	ErrEmailTaken           = errors.New("Emailul este deja folosit")
)
