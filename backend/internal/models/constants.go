package models

import "time"

const (
	// Roluri, statusuri si vizibilitate pentru utilizatori
	RoleMember = "member"
	RoleAdmin  = "admin"

	UserStatusActive    = "active"
	UserStatusSuspended = "suspended"

	VisibilityPublic  = "public"
	VisibilityPrivate = "private"

	// Statusuri pentru intrebari / piete
	QuestionStatusOpen      = "open"
	QuestionStatusClosed    = "closed"
	QuestionStatusResolved  = "resolved"
	QuestionStatusUncertain = "uncertain"

	// Laturi si rezultate
	SideYes = "yes"
	SideNo  = "no"

	// Statusuri pentru propuneri de intrebari
	ProposalStatusDraft    = "draft"
	ProposalStatusPending  = "pending"
	ProposalStatusApproved = "approved"
	ProposalStatusRejected = "rejected"

	// Tipuri de tranzactii (trades)
	TradeTypeBuy  = "buy"
	TradeTypeSell = "sell"

	// Tipuri de miscari in registrul de puncte (point_transactions)
	PointTxSignupBonus = "signup_bonus"
	PointTxTradeBuy    = "trade_buy"
	PointTxTradeSell   = "trade_sell"
	PointTxPayout      = "payout"
	PointTxRefund      = "refund"

	// Statusuri pentru follow
	FollowStatusPending  = "pending"
	FollowStatusAccepted = "accepted"

	// Puncte si preturi in sutimi (100 = 1.00 punct; pret 50 = 5000)
	PointScale = int64(100)
	MaxPrice   = int64(10000)
)

// NowUTC intoarce data curenta in exact formatul ISO-8601 UTC folosit de SQLite.
func NowUTC() string {
	return time.Now().UTC().Format(time.RFC3339)
}
