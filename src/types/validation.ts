import type { Ref } from 'vue';

// Базовые типы для правил валидации
export interface ValidationRule {
  validator: (value: any, formData?: any) => boolean | Promise<boolean>;
  message: string;
}

export interface FieldValidation {
  rules: ValidationRule[];
  required?: boolean;
  defaultValue?: any;
}

export interface ValidationSchema {
  [fieldName: string]: FieldValidation;
}

// Состояние валидации поля
export interface FieldValidationState {
  isValid: boolean;
  isDirty: boolean;
  isTouched: boolean;
  errors: string[];
  isPending: boolean;
}

// Состояние валидации всей формы
export interface FormValidationState {
  isValid: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
  fields: {
    [fieldName: string]: FieldValidationState;
  };
}

// Результат работы композабела валидации
export interface UseValidationReturn {
  formState: Ref<FormValidationState>;
  validateField: (fieldName: string, value: any) => Promise<boolean>;
  validateForm: (formData: any) => Promise<boolean>;
  resetValidation: () => void;
  setFieldValue: (fieldName: string, value: any) => void;
  markAllAsTouched: () => void;
}