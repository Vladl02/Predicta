package api

import (
	"net/http"
	"time"

	"github.com/gin-contrib/sessions"
	"github.com/gin-contrib/sessions/memstore"
	"github.com/gin-gonic/gin"
)

const sessionDuration = 24 * time.Hour

func (h *handler) Router() *gin.Engine {
	r := gin.Default()

	store := memstore.NewStore(h.authKey, h.encryptionKey)

	store.Options(sessions.Options{
		Path:     "/",
		MaxAge:   int(sessionDuration.Seconds()),
		HttpOnly: true,
		Secure:   h.secureCookies,
		SameSite: http.SameSiteLaxMode,
	})

	r.Use(sessions.Sessions("predicta_session", store))

	r.GET("/health", h.health)
	api := r.Group("/api")
	api.POST("/auth/login", h.login)
	api.POST("/auth/register", h.register)
	api.GET("/categories", h.listCategories)

	member := api.Group("", h.requireLogin)
	member.POST("/auth/logout", h.logout)

	return r
}
