package api

import "predicta-backend/internal/service"

type handler struct {
	auth          *service.Auth
	trading       *service.Trading
	authKey       []byte
	encryptionKey []byte
	secureCookies bool
}

func NewHandler(auth *service.Auth, trading *service.Trading, authKey,
	encryptionKey []byte,
	secureCookies bool) *handler {
	return &handler{
		auth:          auth,
		trading:       trading,
		authKey:       authKey,
		encryptionKey: encryptionKey,
		secureCookies: secureCookies,
	}
}
