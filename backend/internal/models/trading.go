package models

type Trade struct {
	ID          int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	UserID      int64  `gorm:"column:user_id;not null" json:"user_id"`
	QuestionID  int64  `gorm:"column:question_id;not null" json:"question_id"`
	Type        string `gorm:"column:type;not null" json:"type"`
	Side        string `gorm:"column:side;not null" json:"side"`
	Qty         int64  `gorm:"column:qty;not null" json:"qty"`
	UnitPrice   int64  `gorm:"column:unit_price;not null" json:"unit_price"`
	TotalAmount int64  `gorm:"column:total_amount;not null" json:"total_amount"`
	CreatedAt   string `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`

	User     *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
	Question *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
}

func (Trade) TableName() string {
	return "trades"
}

type Position struct {
	ID         int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	UserID     int64  `gorm:"column:user_id;not null;uniqueIndex:idx_positions_user_question_side" json:"user_id"`
	QuestionID int64  `gorm:"column:question_id;not null;uniqueIndex:idx_positions_user_question_side" json:"question_id"`
	Side       string `gorm:"column:side;not null;uniqueIndex:idx_positions_user_question_side" json:"side"`
	Qty        int64  `gorm:"column:qty;not null;default:0" json:"qty"`
	TotalCost  int64  `gorm:"column:total_cost;not null;default:0" json:"total_cost"`
	UpdatedAt  string `gorm:"column:updated_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"updated_at"`

	User     *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
	Question *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
}

func (Position) TableName() string {
	return "positions"
}

type PointTransaction struct {
	ID           int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	UserID       int64  `gorm:"column:user_id;not null" json:"user_id"`
	Type         string `gorm:"column:type;not null" json:"type"`
	Amount       int64  `gorm:"column:amount;not null" json:"amount"`
	BalanceAfter int64  `gorm:"column:balance_after;not null" json:"balance_after"`
	QuestionID   *int64 `gorm:"column:question_id" json:"question_id"`
	TradeID      *int64 `gorm:"column:trade_id" json:"trade_id"`
	Note         string `gorm:"column:note;not null;default:''" json:"note"`
	CreatedAt    string `gorm:"column:created_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"created_at"`

	User     *User     `gorm:"foreignKey:UserID;references:ID" json:"user,omitempty"`
	Question *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
	Trade    *Trade    `gorm:"foreignKey:TradeID;references:ID" json:"trade,omitempty"`
}

func (PointTransaction) TableName() string {
	return "point_transactions"
}

type PriceHistory struct {
	ID             int64  `gorm:"column:id;primaryKey;autoIncrement" json:"id"`
	QuestionID     int64  `gorm:"column:question_id;not null" json:"question_id"`
	YesPrice       int64  `gorm:"column:yes_price;not null" json:"yes_price"`
	NoPrice        int64  `gorm:"column:no_price;not null" json:"no_price"`
	TriggerTradeID *int64 `gorm:"column:trigger_trade_id" json:"trigger_trade_id"`
	RecordedAt     string `gorm:"column:recorded_at;not null;default:(strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))" json:"recorded_at"`

	Question     *Question `gorm:"foreignKey:QuestionID;references:ID" json:"question,omitempty"`
	TriggerTrade *Trade    `gorm:"foreignKey:TriggerTradeID;references:ID" json:"trigger_trade,omitempty"`
}

func (PriceHistory) TableName() string {
	return "price_history"
}
