import { ValidationRule } from '@/types/validation';

// Стандартные валидаторы
export const validators = {
  required: (message: string = 'Это поле обязательно'): ValidationRule => ({
    validator: (value: any) => {
      if (value === null || value === undefined) return false;
      if (typeof value === 'string') return value.trim().length > 0;
      if (Array.isArray(value)) return value.length > 0;
      return true;
    },
    message
  }),

  minLength: (min: number, message?: string): ValidationRule => ({
    validator: (value: string) => value.length >= min,
    message: message || `Минимальная длина: ${min} символов`
  }),

  maxLength: (max: number, message?: string): ValidationRule => ({
    validator: (value: string) => value.length <= max,
    message: message || `Максимальная длина: ${max} символов`
  }),

  email: (message: string = 'Некорректный email'): ValidationRule => ({
    validator: (value: string) => 
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message
  }),

  pattern: (regex: RegExp, message: string): ValidationRule => ({
    validator: (value: string) => regex.test(value),
    message
  }),

  min: (min: number, message?: string): ValidationRule => ({
    validator: (value: number) => value >= min,
    message: message || `Минимальное значение: ${min}`
  }),

  max: (max: number, message?: string): ValidationRule => ({
    validator: (value: number) => value <= max,
    message: message || `Максимальное значение: ${max}`
  }),

  custom: (validator: (value: any) => boolean, message: string): ValidationRule => ({
    validator,
    message
  })
};

export default validators;