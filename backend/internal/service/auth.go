package service

import (
	"context"
	"fmt"
	"net/mail"
	"predicta-backend/internal/models"
	"strings"

	"golang.org/x/crypto/bcrypt"
)

type Auth struct {
	users UserStore
}

type RegisterInput struct {
	Name            string
	Username        string
	Email           string
	Password        string
	ConfirmPassword string
}

type LoginInput struct {
	Email    string
	Password string
}

func (s *Auth) Register(ctx context.Context, input RegisterInput) (models.User, error) {
	input.Name = strings.TrimSpace(input.Name)
	input.Email = strings.ToLower(strings.TrimSpace(input.Email))

	if len([]rune(input.Name)) < 3 {
		return models.User{}, ErrInvalidName
	}

	if addr, err := mail.ParseAddress(input.Email); err != nil || addr.Address != input.Email {
		return models.User{}, ErrInvalidEmail
	}

	if err := validateUsername(input.Username); err != nil {
		return models.User{}, err
	}

	if err := validatePassword(input.Password); err != nil {
		return models.User{}, err
	}

	if input.Password != input.ConfirmPassword {
		return models.User{}, ErrWrongConfirmPassword
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)

	if err != nil {
		return models.User{}, fmt.Errorf("generate hash parolă: %w", err)
	}

	// salvez string in coloana password_has din baza de date

	_ = hash

	return models.User{}, nil
}

func (s *Auth) login(ctx context.Context, input LoginInput) (models.User, error) {
	input.Email = strings.ToLower(strings.TrimSpace(input.Email))

	// service get user and stored hash () by email

	err := bcrypt.CompareHashAndPassword([]byte(storedHash), []byte(input.Password))
	if err != nil {
		return models.User{}, ErrInvalidCredentials
	}

	models.User{}, nil
}

func validatePassword(p string) error {
	if len(p) > 72 {
		return ErrWeakPassword
	}

	min8Runes := false
	min1Number := false
	min1BigLetter := false
	min1SpecialChar := false

	nrRunes := 0

	for _, r := range p {
		nrRunes += 1
		switch {
		case r >= '0' && r <= '9':
			min1Number = true
		case r >= 'A' && r <= 'Z':
			min1BigLetter = true
		case r >= 'a' && r <= 'z':
			// conditie createa doar pentru logica la default
		default:
			min1SpecialChar = true
		}
	}

	min8Runes = (nrRunes >= 8)
	if !min8Runes || !min1Number || !min1BigLetter || !min1SpecialChar {
		return ErrWeakPassword
	}
	return nil
}

func validateUsername(u string) error {
	if len(u) < 3 || len(u) > 20 {
		return ErrInvalidUsername
	}

	for _, r := range u {
		if !(('a' <= r && r <= 'z') || ('0' <= r && r <= '9') || r == '.' || r == '_') {
			return ErrInvalidUsername
		}
	}

	return nil
}
