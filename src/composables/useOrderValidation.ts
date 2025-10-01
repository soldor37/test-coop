import { useValidation, type ValidationRules } from './useValidation'

export interface OrderFormData extends Record<string, unknown> {
  title: string
  city: string
  deadline: string
  paymentType: string
  weight: number | null
  description: string
  isAdvance: boolean
  features: string[]
}

/**
 * Правила валидации для формы заказа
 */
const orderValidationRules: ValidationRules<OrderFormData> = {
  title: (value: unknown) => {
    if (!value || !value.toString().trim()) {
      return 'Название заказа обязательно'
    }
    if (value.toString().length > 100) {
      return 'Название заказа не должно превышать 100 символов'
    }
    return null
  },

  city: (value: unknown) => {
    if (!value || !value.toString().trim()) {
      return 'Город обязателен'
    }
    return null
  },

  deadline: (value: unknown) => {
    if (!value || !value.toString().trim()) {
      return 'Дедлайн обязателен'
    }
    return null
  },

  paymentType: (value: unknown) => {
    if (!value || !value.toString().trim()) {
      return 'Вид оплаты обязателен'
    }
    return null
  },

  weight: (value: unknown) => {
    if (value === null || value === undefined) {
      return 'Вес обязателен'
    }
    const weightNum = Number(value)
    if (isNaN(weightNum) || weightNum <= 0) {
      return 'Вес должен быть положительным числом'
    }
    if (weightNum > 10000) {
      return 'Вес не должен превышать 10000 кг'
    }
    return null
  },
}


export function useOrderValidation() {
  return useValidation<OrderFormData>(orderValidationRules)
}
