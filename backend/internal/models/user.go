package models

type User struct {
	ID                 int64   `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	Name               string  `gorm:"column:name;not null" json:"name"`
	Username           string  `gorm:"column:username;not null;uniqueIndex" json:"username"`
	Email              string  `gorm:"column:email;not null;uniqueIndex" json:"email"`
	PasswordHash       string  `gorm:"column:password_hash;not null" json:"-"`
	Role               string  `gorm:"column:role;not null;default:member" json:"role"`
	Status             string  `gorm:"column:status;not null;default:active" json:"status"`
	Visibility         string  `gorm:"column:visibility;not null;default:public" json:"visibility"`
	Bio                string  `gorm:"column:bio;not null;default:''" json:"bio"`
	AvatarURL          string  `gorm:"column:avatar_url;not null;default:''" json:"avatar_url"`
	Balance            int64   `gorm:"column:balance;not null;default:100000" json:"balance"`
	CorrectPredictions int     `gorm:"column:correct_predictions;not null;default:0" json:"correct_predictions"`
	TotalPredictions   int     `gorm:"column:total_predictions;not null;default:0" json:"total_predictions"`
	TokenVersion       int     `gorm:"column:token_version;not null;default:0" json:"-"`
	LastLoginAt        *string `gorm:"column:last_login_at" json:"last_login_at"`
	CreatedAt          string  `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt          string  `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`
	DeletedAt          *string `gorm:"column:deleted_at" json:"deleted_at,omitempty"`
}

func (User) TableName() string {
	return "users"
}

type Follow struct {
	ID          int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	RequesterID int64  `gorm:"column:requester_id;not null;uniqueIndex:idx_follows_pair" json:"requester_id"`
	TargetID    int64  `gorm:"column:target_id;not null;uniqueIndex:idx_follows_pair" json:"target_id"`
	Status      string `gorm:"column:status;not null;default:pending" json:"status"`
	CreatedAt   string `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt   string `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`

	Requester *User `gorm:"foreignKey:RequesterID;references:ID" json:"requester,omitempty"`
	Target    *User `gorm:"foreignKey:TargetID;references:ID" json:"target,omitempty"`
}

func (Follow) TableName() string {
	return "follows"
}
