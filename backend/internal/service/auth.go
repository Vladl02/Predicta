package service

import (
	"context"
	"errors"
	"fmt"
	"net/mail"
	"predicta-backend/internal/models"
	"predicta-backend/internal/store"
	"strings"

	"golang.org/x/crypto/bcrypt"
)

type Auth struct {
	users *store.Users
}

func NewAuth(users *store.Users) *Auth {
	return &Auth{users: users}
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

	user, err := s.users.Create(ctx, models.User{
		Name:         input.Name,
		Username:     input.Username,
		Email:        input.Email,
		PasswordHash: string(hash),
	})

	if err != nil {
		return models.User{}, fmt.Errorf("creare utilizator: %w", err)
	}

	return user, nil
}

func (s *Auth) Login(ctx context.Context, input LoginInput) (models.User, error) {
	input.Email = strings.ToLower(strings.TrimSpace(input.Email))

	// service get user and stored hash () by email
	user, err := s.users.GetByEmail(ctx, input.Email)
	if errors.Is(err, store.ErrNotFound) {
		return models.User{}, ErrInvalidCredentials
	}
	if err != nil {
		return models.User{}, fmt.Errorf("citire utilizator: %w", err)
	}

	err = bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(input.Password))
	if err != nil {
		return models.User{}, ErrInvalidCredentials
	}

	return user, nil
}

func (s *Auth) GetUser(ctx context.Context, id int64) (models.User, error) {
	user, err := s.users.GetByID(ctx, id)
	if err != nil {
		return models.User{}, fmt.Errorf("citire utilizator: %w", err)
	}
	return user, nil
}

// MakeAdmin dă rolul de admin unui utilizator. Intenționat nu există operația inversă:
// un admin se elimină doar prin SQL, ca un admin să nu îi poată scoate pe ceilalți.
func (s *Auth) MakeAdmin(ctx context.Context, id int64) error {
	if err := s.users.UpdateRole(ctx, id, models.RoleAdmin); err != nil {
		return fmt.Errorf("numire admin: %w", err)
	}
	return nil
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
