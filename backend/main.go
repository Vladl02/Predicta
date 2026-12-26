package main

import (
	"encoding/hex"
	"errors"
	"log"
	"net/http"
	"os"
	"predicta-backend/internal/api"
	"predicta-backend/internal/service"
	"time"
)

func main() {

	if err := runApp(); err != nil {
		log.Fatal(err)
	}

}

func runApp() error {

	//	r := gin.Default()
	auth := &service.Auth{}
	trading := &service.Trading{}

	h := api.NewHandler(
		auth,
		trading,
		readKey("SESSION_AUTH_KEY"),
		readKey("SESSION_ENCRYPTION_KEY"),
		false,
	) // true în producție, cu HTTPS

	srv := &http.Server{
		Addr:              "localhost:8080",
		Handler:           h.Router(), // Gin
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	log.Printf("server pornit pe http://%s", srv.Addr)

	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}

	return nil
}

func readKey(name string) []byte {
	key, err := hex.DecodeString(os.Getenv(name))
	if err != nil || len(key) != 32 {
		log.Fatalf("%s trebuie să aibă 64 de caractere hex", name)
	}
	return key
}
