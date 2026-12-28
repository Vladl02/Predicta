package store

import (
	"context"
	"errors"
	"predicta-backend/internal/models"

	"gorm.io/gorm"
)

type Users struct {
	db *gorm.DB
}

func NewUsers(db *gorm.DB) *Users {
	return &Users{db: db}
}

func (r *Users) List(ctx context.Context) ([]models.User, error) {
	var users []models.User

	if err := r.db.WithContext(ctx).Order("name ASC").Find(&users).Error; err != nil {
		return users, err
	}
	return users, nil
}

func (r *Users) Create(ctx context.Context, user models.User) (models.User, error) {
	err := r.db.WithContext(ctx).Create(&user).Error
	if errors.Is(err, gorm.ErrDuplicatedKey) {
		var count int64
		err := r.db.WithContext(ctx).Model(&models.User{}).
			Where("username = ?", user.Username).
			Count(&count).Error
		if err != nil {
			return models.User{}, err
		}
		if count > 0 {
			return models.User{}, ErrUsernameTaken
		}
		return models.User{}, ErrEmailTaken
	}
	if err != nil {
		return models.User{}, err
	}
	return user, nil
}

func (r *Users) GetByEmail(ctx context.Context, email string) (models.User, error) {
	var user models.User

	if err := r.db.WithContext(ctx).Where("email = ? AND deleted_at IS NULL", email).First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return models.User{}, ErrNotFound
		}
		return models.User{}, err
	}
	return user, nil
}

func (r *Users) GetByID(ctx context.Context, id int64) (models.User, error) {
	var user models.User

	if err := r.db.WithContext(ctx).Where("id = ? AND deleted_at IS NULL", id).First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return models.User{}, ErrNotFound
		}
		return models.User{}, err
	}
	return user, nil
}

func (r *Users) UpdateRole(ctx context.Context, id int64, role string) error {
	result := r.db.WithContext(ctx).Model(&models.User{}).
		Where("id = ? AND deleted_at IS NULL", id).
		Updates(map[string]any{"role": role, "updated_at": models.NowUTC()})
	if result.Error != nil {
		return result.Error
	}
	if result.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}
