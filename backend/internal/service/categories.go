package service

import (
	"context"
	"predicta-backend/internal/models"
	"predicta-backend/internal/store"
)

type Categories struct {
	categories *store.Categories
}

func NewCategories(categories *store.Categories) *Categories {
	return &Categories{categories: categories}
}

func (s *Categories) List(ctx context.Context) ([]models.Category, error) {
	return s.categories.List(ctx)
}
