package api

import (
	"errors"
	"log"
	"net/http"
	"strconv"

	"predicta-backend/internal/service"

	"github.com/gin-gonic/gin"
)

func (h *handler) makeAdmin(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id invalid"})
		return
	}

	err = h.auth.MakeAdmin(c.Request.Context(), id)
	if errors.Is(err, service.ErrNotFound) {
		c.JSON(http.StatusNotFound, gin.H{"error": "utilizatorul nu există"})
		return
	}
	if err != nil {
		log.Printf("makeAdmin: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "eroare internă"})
		return
	}
	c.Status(http.StatusNoContent)
}
