package api

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func (h *handler) health(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"status": "ok"})
}
