module github.com/azureiya85/sharing-vision/backend

go 1.23

require (
	github.com/go-chi/chi/v5 v5.3.1
	github.com/go-playground/validator/v10 v10.20.0
	github.com/go-sql-driver/mysql v1.8.1
	github.com/jmoiron/sqlx v1.4.0
	github.com/joho/godotenv v1.5.1
	github.com/rs/cors v1.11.0
)

require (
	filippo.io/edwards25519 v1.1.0 // indirect
	github.com/gabriel-vasile/mimetype v1.4.3 // indirect
	github.com/go-playground/locales v0.14.1 // indirect
	github.com/go-playground/universal-translator v0.18.1 // indirect
	github.com/leodido/go-urn v1.4.0 // indirect
	golang.org/x/crypto v0.19.0 // indirect
	golang.org/x/net v0.21.0 // indirect
	golang.org/x/sys v0.17.0 // indirect
	golang.org/x/text v0.14.0 // indirect
)

replace filippo.io/edwards25519 => github.com/FiloSottile/edwards25519 v1.1.0

replace golang.org/x/crypto => github.com/golang/crypto v0.19.0

replace golang.org/x/text => github.com/golang/text v0.14.0

replace golang.org/x/net => github.com/golang/net v0.21.0
