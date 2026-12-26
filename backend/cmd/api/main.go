package main

import (
	"log"
	"os"

	"net/http"

	"github.com/gin-gonic/gin"
	"predicta-backend/internal/config"
	"predicta-backend/internal/handlers"
)

func main() {
	db := config.ConnectDB("predicta.db")

	// este create if not exists deci e ok
	config.RunMigration(db, "migrations/001_init.up.sql")

	// RUN_SEED=true go run ./cmd/api
	if os.Getenv("RUN_SEED") == "true" {
		if err := config.RunSeed(db, "migrations/seed.sql"); err != nil {
			log.Fatalf("eroare la seed: %v", err)
		}
	}

	r := gin.Default()
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})

	categoryHandler := handlers.NewCategoryHandler(db)

	api := r.Group("/api")
	api.GET("/categories", categoryHandler.List)

	r.Run(":8080")
}
