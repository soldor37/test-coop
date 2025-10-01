import { ref, computed } from 'vue'

export type ValidationErrors = Record<string, string>
export type ValidationRules<T> = Record<keyof T, (value: unknown) => string | null>

export function useValidation<T extends Record<string, unknown>>(rules?: ValidationRules<T>) {
  const validationErrors = ref<ValidationErrors>({})

  /**
   * Валидирует отдельное поле формы
   */
  const validateField = (field: keyof T, value: unknown): string | null => {
    if (!rules || !rules[field]) {
      return null
    }
    return rules[field](value)
  }

  /**
   * Валидирует всю форму
   */
  const validateForm = (formData: T): ValidationErrors => {
    const errors: ValidationErrors = {}

    if (rules) {
      for (const field in rules) {
        const fieldError = validateField(field, formData[field])
        if (fieldError) {
          errors[field as string] = fieldError
        }
      }
    }

    return errors
  }

  /**
   * Валидирует поле и обновляет ошибки валидации
   */
  const validateAndUpdateField = (field: keyof T, value: unknown) => {
    const fieldError = validateField(field, value)
    if (fieldError) {
      validationErrors.value[field as string] = fieldError
    } else {
      delete validationErrors.value[field as string]
    }
  }

  /**
   * Очищает все ошибки валидации
   */
  const clearValidationErrors = () => {
    validationErrors.value = {}
  }

  /**
   * Очищает ошибку для конкретного поля
   */
  const clearFieldError = (field: keyof T) => {
    delete validationErrors.value[field as string]
  }

  /**
   * Устанавливает ошибки валидации
   */
  const setValidationErrors = (errors: ValidationErrors) => {
    validationErrors.value = errors
  }

  /**
   * Проверяет, валидна ли форма (нет ошибок валидации)
   */
  const isFormValid = computed(() => {
    return Object.keys(validationErrors.value).length === 0
  })

  /**
   * Проверяет, есть ли ошибка для конкретного поля
   */
  const hasFieldError = (field: keyof T): boolean => {
    return !!validationErrors.value[field as string]
  }

  /**
   * Получает ошибку для конкретного поля
   */
  const getFieldError = (field: keyof T): string | undefined => {
    return validationErrors.value[field as string]
  }

  return {
    validationErrors,
    isFormValid,
    validateField,
    validateForm,
    validateAndUpdateField,
    clearValidationErrors,
    clearFieldError,
    setValidationErrors,
    hasFieldError,
    getFieldError,
  }
}
