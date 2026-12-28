package main

import (
	"encoding/hex"
	"errors"
	"fmt"
	"log"
	"net/http"
	"predicta-backend/internal/api"
	"predicta-backend/internal/config"
	"predicta-backend/internal/service"
	"predicta-backend/internal/store"
	"time"

	"github.com/joho/godotenv"
)

func main() {

	if err := runApp(); err != nil {
		log.Fatal(err)
	}

}

func runApp() error {
	env, err := godotenv.Read() // reads .env
	if err != nil {
		return fmt.Errorf("citire .env: %w", err)
	}

	//	r := gin.Default()
	db := config.ConnectDB("predicta.db")
	config.RunMigration(db, "migrations/001_init.up.sql")

	// RUN_SEED=true go run ./cmd/api
	if env["RUN_SEED"] == "true" {
		if err := config.RunSeed(db, "migrations/seed.sql"); err != nil {
			log.Fatalf("eroare la seed: %v", err)
		}
	}

	usersStore := store.NewUsers(db)
	categoriesStore := store.NewCategories(db)

	auth := service.NewAuth(usersStore)
	trading := &service.Trading{}
	categories := service.NewCategories(categoriesStore)

	h := api.NewHandler(
		auth,
		trading,
		categories,
		readKey(env, "SESSION_AUTH_KEY"),
		readKey(env, "SESSION_ENCRYPTION_KEY"),
		false,
	) // true în producție, cu HTTPS

	srv := &http.Server{
		Addr:              "localhost:8080",
		Handler:           http.NewCrossOriginProtection().Handler(h.Router()), // Gin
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

func readKey(env map[string]string, name string) []byte {
	key, err := hex.DecodeString(env[name])
	if err != nil || len(key) != 32 {
		log.Fatalf("%s trebuie să aibă 64 de caractere hex", name)
	}
	return key
}
