package api

import (
	"errors"
	"log"
	"net/http"
	"predicta-backend/internal/service"
	"time"

	gorilla "github.com/gorilla/sessions"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func (h *handler) register(c *gin.Context) {
	var body struct {
		Name     string `json:"name" binding:"required"`
		Username string `json:"username" binding:"required"`
		Email    string `json:"email" binding:"required"`
		Password string `json:"password" binding:"required"`
		Confirm  string `json:"confirm" binding:"required"`
	}
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "date invalide"})
		return
	}
	user, err := h.auth.Register(c.Request.Context(),
		service.RegisterInput{
			Name:            body.Name,
			Username:        body.Username,
			Email:           body.Email,
			Password:        body.Password,
			ConfirmPassword: body.Confirm,
		},
	)

	switch {
	case err == nil:
		// continue below
	case errors.Is(err, service.ErrUsernameTaken):
		c.JSON(http.StatusConflict, gin.H{"error": "Username-ul a fost deja luat"})
		return
	case errors.Is(err, service.ErrEmailTaken):
		c.JSON(http.StatusConflict, gin.H{"error": "Emailul este deja folosit"})
		return
	case errors.Is(err, service.ErrInvalidName),
		errors.Is(err, service.ErrInvalidEmail),
		errors.Is(err, service.ErrInvalidUsername),
		errors.Is(err, service.ErrWeakPassword),
		errors.Is(err, service.ErrWrongConfirmPassword):
		c.JSON(http.StatusBadRequest, gin.H{"error": "date invalide"})
		return
	default:
		log.Printf("register: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "eroare la inregistrare"})
		return
	}

	if err := h.startSession(c, user.ID); err != nil {
		log.Printf("salvare sesiune: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "cont creat, dar autentificarea a esuat"})
		return
	}

	c.JSON(http.StatusCreated, user)
}

func (h *handler) login(c *gin.Context) {
	var body struct {
		Email    string `json:"email" binding:"required"`
		Password string `json:"password" binding:"required"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "date invalide"})
		return
	}

	user, err := h.auth.Login(c.Request.Context(),
		service.LoginInput{
			Email: body.Email, Password: body.Password,
		},
	)

	if errors.Is(err, service.ErrInvalidCredentials) {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "credentiale invalide"})
		return
	}

	if err != nil {
		log.Printf("login: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "eroare internă"})
		return
	}

	if err := h.startSession(c, user.ID); err != nil {
		log.Printf("Salvare sesiune: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "erroare internă"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "loged in"})
}

func (h *handler) logout(c *gin.Context) {
	session := sessions.Default(c)
	session.Clear()
	session.Options(sessions.Options{Path: "/", MaxAge: -1})
	if err := session.Save(); err != nil {
		log.Printf("ștergere sesiune: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "eroare internă"})
		return
	}
	c.Status(http.StatusNoContent)
}

func (h *handler) me(c *gin.Context) {
	user, err := h.auth.GetUser(c.Request.Context(), c.GetInt64("userID"))
	if errors.Is(err, service.ErrNotFound) {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "autentificare necesară"})
		return
	}
	if err != nil {
		log.Printf("me: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "eroare internă"})
		return
	}
	c.JSON(http.StatusOK, user)
}

func (h *handler) startSession(c *gin.Context, userID int64) error {
	session := sessions.Default(c)
	session.Clear()

	session.(interface{ Session() *gorilla.Session }).Session().ID = "" // ID nou la fiecare login
	session.Options(sessions.Options{
		Path:     "/",
		MaxAge:   int(sessionDuration.Seconds()),
		HttpOnly: true,
		Secure:   h.secureCookies,
		SameSite: http.SameSiteLaxMode,
	})
	session.Set("user_id", userID)
	session.Set("expires_at", time.Now().Add(sessionDuration).Unix())
	return session.Save()
}
