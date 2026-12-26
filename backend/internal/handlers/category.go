package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"predicta-backend/internal/models"
)

type CategoryHandler struct {
	db *gorm.DB
}

func NewCategoryHandler(db *gorm.DB) *CategoryHandler {
	return &CategoryHandler{db: db}
}

// List intoarce toate categoriile ordonate alfabetic dupa nume.
func (h *CategoryHandler) List(c *gin.Context) {
	var categories []models.Category

	if err := h.db.Order("name ASC").Find(&categories).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "nu am putut incarca categoriile",
		})
		return
	}

	c.JSON(http.StatusOK, categories)
}
