package api

import (
	"errors"
	"log"
	"net/http"
	"time"

	"predicta-backend/internal/service"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func (h *handler) Login(c *gin.Context) {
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

	session := sessions.Default(c)
	session.Clear()
	session.Set("user_id", user.ID)
	session.Set("expires_at",
		time.Now().Add(sessionDuration).Unix())

	if err := session.Save(); err != nil {
		log.Printf("Salvare sesiune: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "erroare internă"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "authenticated"})
}

func (h *handler) Logout(c *gin.Context) {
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
