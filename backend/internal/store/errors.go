package store

import "errors"

// Erori descoperite de baza de date.
var (
	ErrNotFound      = errors.New("nu a fost găsit")
	ErrUsernameTaken = errors.New("Username-ul a fost deja luat")
	ErrEmailTaken    = errors.New("Emailul este deja folosit")
)
