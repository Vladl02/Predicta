package api

import (
	"net/http"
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
	c.Set("userID", userID)
	c.Next()
}
