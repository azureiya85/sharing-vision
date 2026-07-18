package repository

import (
	"database/sql"
	"errors"

	"github.com/jmoiron/sqlx"

	"github.com/azureiya85/sharing-vision/backend/internal/models"
)

// ErrNotFound is returned when a post with the given id doesn't exist.
var ErrNotFound = errors.New("post not found")

type PostRepository struct {
	db *sqlx.DB
}

func NewPostRepository(db *sqlx.DB) *PostRepository {
	return &PostRepository{db: db}
}

// Create inserts a new post and returns it with its generated id and timestamps.
func (r *PostRepository) Create(p *models.PostRequest) (*models.Post, error) {
	const query = `
		INSERT INTO posts (title, content, category, status)
		VALUES (?, ?, ?, ?)`

	res, err := r.db.Exec(query, p.Title, p.Content, p.Category, p.Status)
	if err != nil {
		return nil, err
	}

	id, err := res.LastInsertId()
	if err != nil {
		return nil, err
	}

	return r.GetByID(id)
}

// List returns posts ordered by newest first, paginated by limit & offset.
func (r *PostRepository) List(limit, offset int) ([]models.Post, error) {
	const query = `
		SELECT id, title, content, category, created_date, updated_date, status
		FROM posts
		ORDER BY id DESC
		LIMIT ? OFFSET ?`

	posts := []models.Post{}
	if err := r.db.Select(&posts, query, limit, offset); err != nil {
		return nil, err
	}
	return posts, nil
}

// GetByID returns a single post, or ErrNotFound if it doesn't exist.
func (r *PostRepository) GetByID(id int64) (*models.Post, error) {
	const query = `
		SELECT id, title, content, category, created_date, updated_date, status
		FROM posts
		WHERE id = ?`

	var post models.Post
	if err := r.db.Get(&post, query, id); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &post, nil
}

// Update overwrites an existing post's fields. Returns ErrNotFound if no row matched.
func (r *PostRepository) Update(id int64, p *models.PostRequest) (*models.Post, error) {
	const query = `
		UPDATE posts
		SET title = ?, content = ?, category = ?, status = ?
		WHERE id = ?`

	res, err := r.db.Exec(query, p.Title, p.Content, p.Category, p.Status, id)
	if err != nil {
		return nil, err
	}

	rows, err := res.RowsAffected()
	if err != nil {
		return nil, err
	}
	if rows == 0 {
		return nil, ErrNotFound
	}

	return r.GetByID(id)
}

// Delete removes a post. Returns ErrNotFound if no row matched.
func (r *PostRepository) Delete(id int64) error {
	const query = `DELETE FROM posts WHERE id = ?`

	res, err := r.db.Exec(query, id)
	if err != nil {
		return err
	}

	rows, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if rows == 0 {
		return ErrNotFound
	}
	return nil
}
