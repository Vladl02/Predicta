package api

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

func (h *handler) listCategories(c *gin.Context) {
	categories, err := h.categories.List(c.Request.Context())
	if err != nil {
		log.Printf("listare categorii: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "nu am putut incarca categoriile",
		})
		return
	}
	c.JSON(http.StatusOK, categories)
}
