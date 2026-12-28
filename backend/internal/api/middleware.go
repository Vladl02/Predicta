package api

import (
	"errors"
	"log"
	"net/http"
	"predicta-backend/internal/models"
	"predicta-backend/internal/service"
	"time"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func (h *handler) requireLogin(c *gin.Context) {
	session := sessions.Default(c)
	userID, okID := session.Get("user_id").(int64)
	expiresAt, okExp := session.Get("expires_at").(int64)

	if !okID || !okExp || time.Now().Unix() >= expiresAt {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "autentificare necesară"})
		return
	}

	user, err := h.auth.GetUser(c.Request.Context(), userID)
	if errors.Is(err, service.ErrNotFound) {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "autentificare necesară"})
		return
	}
	if err != nil {
		log.Printf("requireLogin: %v", err)
		c.AbortWithStatusJSON(http.StatusInternalServerError, gin.H{"error": "eroare internă"})
		return
	}
	if user.Status != models.UserStatusActive {
		c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "contul este suspendat"})
		return
	}

	c.Set("userID", user.ID)
	c.Set("role", user.Role)
	c.Next()
}

func (h *handler) requireRole(role string) gin.HandlerFunc {
	return func(c *gin.Context) {
		if c.GetString("role") != role {
			c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "acces interzis"})
			return
		}
		c.Next()
	}
}
