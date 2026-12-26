package models

type Category struct {
	ID          int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	Name        string `gorm:"column:name;not null;uniqueIndex" json:"name"`
	Slug        string `gorm:"column:slug;not null;uniqueIndex" json:"slug"`
	Description string `gorm:"column:description;not null;default:''" json:"description"`
	CreatedAt   string `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
}

func (Category) TableName() string {
	return "categories"
}

type Question struct {
	ID           int64   `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	CategoryID   int64   `gorm:"column:category_id;not null" json:"category_id"`
	Question     string  `gorm:"column:question;not null" json:"question"`
	Rules        string  `gorm:"column:rules;not null;default:''" json:"rules"`
	SourceURL    *string `gorm:"column:source_url" json:"source_url"`
	Status       string  `gorm:"column:status;not null;default:open" json:"status"`
	Outcome      *string `gorm:"column:outcome" json:"outcome"`
	YesPrice     int64   `gorm:"column:yes_price;not null;default:5000" json:"yes_price"`
	NoPrice      int64   `gorm:"column:no_price;not null;default:5000" json:"no_price"`
	VolumePoints int64   `gorm:"column:volume_points;not null;default:0" json:"volume_points"`
	RatingAvg    float64 `gorm:"column:rating_avg;not null;default:0" json:"rating_avg"`
	RatingCount  int     `gorm:"column:rating_count;not null;default:0" json:"rating_count"`
	OpensAt      string  `gorm:"column:opens_at;not null" json:"opens_at"`
	ClosesAt     string  `gorm:"column:closes_at;not null" json:"closes_at"`
	DecidesAt    string  `gorm:"column:decides_at;not null" json:"decides_at"`
	ResolvedAt   *string `gorm:"column:resolved_at" json:"resolved_at"`
	CreatedBy    int64   `gorm:"column:created_by;not null" json:"created_by"`
	ResolvedBy   *int64  `gorm:"column:resolved_by" json:"resolved_by"`
	CreatedAt    string  `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt    string  `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`

	Category *Category `gorm:"foreignKey:CategoryID;references:ID" json:"category,omitempty"`
	Creator  *User     `gorm:"foreignKey:CreatedBy;references:ID" json:"creator,omitempty"`
	Resolver *User     `gorm:"foreignKey:ResolvedBy;references:ID" json:"resolver,omitempty"`
}

func (Question) TableName() string {
	return "questions"
}

type QuestionProposal struct {
	ID                int64   `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	UserID            int64   `gorm:"column:user_id;not null" json:"user_id"`
	CategoryID        int64   `gorm:"column:category_id;not null" json:"category_id"`
	Question          string  `gorm:"column:question;not null" json:"question"`
	Rules             string  `gorm:"column:rules;not null;default:''" json:"rules"`
	SourceURL         *string `gorm:"column:source_url" json:"source_url"`
	DecidesAt         *string `gorm:"column:decides_at" json:"decides_at"`
	Status            string  `gorm:"column:status;not null;default:draft" json:"status"`
	ReviewedBy        *int64  `gorm:"column:reviewed_by" json:"reviewed_by"`
	RejectReason      string  `gorm:"column:reject_reason;not null;default:''" json:"reject_reason"`
	CreatedQuestionID *int64  `gorm:"column:created_question_id" json:"created_question_id"`
	ReviewedAt        *string `gorm:"column:reviewed_at" json:"reviewed_at"`
	CreatedAt         string  `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt         string  `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`

	User            *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
	Category        *Category `gorm:"foreignKey:CategoryID;references:ID" json:"category,omitempty"`
	Reviewer        *User     `gorm:"foreignKey:ReviewedBy;references:ID" json:"reviewer,omitempty"`
	CreatedQuestion *Question `gorm:"foreignKey:CreatedQuestionID;references:ID" json:"created_question,omitempty"`
}

func (QuestionProposal) TableName() string {
	return "question_proposals"
}

type Rating struct {
	ID         int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	UserID     int64  `gorm:"column:user_id;not null;uniqueIndex:idx_ratings_user_question" json:"user_id"`
	QuestionID int64  `gorm:"column:question_id;not null;uniqueIndex:idx_ratings_user_question" json:"question_id"`
	Score      int    `gorm:"column:score;not null" json:"score"`
	CreatedAt  string `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt  string `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`

	User     *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
	Question *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
}

func (Rating) TableName() string {
	return "ratings"
}

type Comment struct {
	ID         int64   `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	QuestionID int64   `gorm:"column:question_id;not null" json:"question_id"`
	UserID     int64   `gorm:"column:user_id;not null" json:"user_id"`
	Content    string  `gorm:"column:content;not null" json:"content"`
	CreatedAt  string  `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`
	UpdatedAt  string  `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`
	DeletedAt  *string `gorm:"column:deleted_at" json:"deleted_at,omitempty"`

	Question *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
	User     *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
}

func (Comment) TableName() string {
	return "comments"
}
