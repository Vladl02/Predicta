package config

import (
	"log"
	"os"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
)

func ConnectDB(dbPath string) *gorm.DB {
	db, err := gorm.Open(sqlite.Open(dbPath), &gorm.Config{TranslateError: true})

	if err != nil {
		log.Fatalf("eroare conectare SQLite: %v", err)
	}

	sqlDB, err := db.DB()

	if err != nil {
		log.Fatalf("eroare obtinere conexiune SQL: %v", err)
	}

	sqlDB.SetMaxOpenConns(1)

	for _, pragma := range []string{
		"PRAGMA foreign_keys = ON;",   // sqlite verifica foreign keys
		"PRAGMA journal_mode = WAL;",  // performanta
		"PRAGMA busy_timeout = 5000;", // timeout 5 secunde daca db e blocata
	} {
		tx := db.Exec(pragma)
		if err := tx.Error; err != nil {
			log.Fatalf("eroare la %s: %v", pragma, err)
		}
	}

	return db
}

func RunMigration(db *gorm.DB, path string) {
	sqlBytes, err := os.ReadFile(path)

	if err != nil {
		log.Fatalf("eroare citire migratie: %s ; %v", path, err)
	}

	tx := db.Exec(string(sqlBytes))
	if err := tx.Error; err != nil {
		log.Fatalf("eroare rulare migratie: %s ; %v", path, err)
	}
}

func RunSeed(db *gorm.DB, path string) error {
	sqlBytes, err := os.ReadFile(path)

	if err != nil {
		return err
	}

	tx := db.Exec(string(sqlBytes))
	if err := tx.Error; err != nil {
		return err
	}

	return nil
}
