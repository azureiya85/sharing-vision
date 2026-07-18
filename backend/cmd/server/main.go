package main

import (
	"log"
	"net/http"

	"github.com/go-chi/chi/v5"
	chimw "github.com/go-chi/chi/v5/middleware"

	"github.com/azureiya85/sharing-vision/backend/internal/config"
	"github.com/azureiya85/sharing-vision/backend/internal/database"
	"github.com/azureiya85/sharing-vision/backend/internal/handlers"
	appmw "github.com/azureiya85/sharing-vision/backend/internal/middleware"
	"github.com/azureiya85/sharing-vision/backend/internal/repository"
)

func main() {
	cfg := config.Load()

	db, err := database.Connect(cfg.DSN())
	if err != nil {
		log.Fatalf("database connection failed: %v", err)
	}
	defer db.Close()
	log.Println("connected to MySQL")

	postRepo := repository.NewPostRepository(db)
	postHandler := handlers.NewPostHandler(postRepo)

	r := chi.NewRouter()
	r.Use(chimw.Logger)
	r.Use(chimw.Recoverer)
	r.Use(appmw.CORS([]string{
		"http://localhost:3000",
		"http://127.0.0.1:3000",
	}))

	r.Route("/article", func(r chi.Router) {
		r.Post("/", postHandler.Create)              // #1 create
		r.Get("/{limit}/{offset}", postHandler.List) // #2 paginated list
		r.Get("/{id}", postHandler.GetByID)          // #3 get by id

		// #4 update: spec lists POST / PUT / PATCH for this route.
		r.Put("/{id}", postHandler.Update)
		r.Patch("/{id}", postHandler.Update)
		r.Post("/{id}", postHandler.Update)

		// #5 delete: spec also lists POST for delete on the same URL as #4,
		r.Delete("/{id}", postHandler.Delete)
	})

	addr := ":" + cfg.AppPort
	log.Printf("server listening on %s", addr)
	if err := http.ListenAndServe(addr, r); err != nil {
		log.Fatalf("server failed: %v", err)
	}
}
