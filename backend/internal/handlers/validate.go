package handlers

import (
	"fmt"

	"github.com/go-playground/validator/v10"

	"github.com/azureiya85/sharing-vision/backend/internal/models"
)

var validate = validator.New()

func validationMessages(err error) []string {
	verrs, ok := err.(validator.ValidationErrors)
	if !ok {
		return []string{err.Error()}
	}

	messages := make([]string, 0, len(verrs))
	for _, fe := range verrs {
		field := fe.Field()
		switch fe.Tag() {
		case "required":
			messages = append(messages, fmt.Sprintf("%s is required", field))
		case "min":
			messages = append(messages, fmt.Sprintf("%s must be at least %s characters", field, fe.Param()))
		case "oneof":
			messages = append(messages, fmt.Sprintf("%s must be one of: %s", field, fe.Param()))
		default:
			messages = append(messages, fmt.Sprintf("%s is invalid", field))
		}
	}
	return messages
}

func validatePostRequest(p *models.PostRequest) []string {
	if err := validate.Struct(p); err != nil {
		return validationMessages(err)
	}
	return nil
}
