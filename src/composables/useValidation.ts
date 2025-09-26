import { ref, Ref } from 'vue';
import {
  ValidationSchema,
  FormValidationState,
  FieldValidationState,
  UseValidationReturn
} from '@/types/validation';

export function useValidation(validationSchema: ValidationSchema): UseValidationReturn {
  // Инициализация состояния полей
  const initialFieldState: { [key: string]: FieldValidationState } = {};
  
  Object.keys(validationSchema).forEach(fieldName => {
    initialFieldState[fieldName] = {
      isValid: false,
      isDirty: false,
      isTouched: false,
      errors: [],
      isPending: false
    };
  });

  // Реактивное состояние формы
  const formState: Ref<FormValidationState> = ref({
    isValid: false,
    isDirty: false,
    isSubmitting: false,
    fields: initialFieldState
  });

  // Валидация одного поля
  const validateField = async (fieldName: string, value: any): Promise<boolean> => {
    if (!validationSchema[fieldName]) {
      console.warn(`Поле "${fieldName}" не найдено в схеме валидации`);
      return true;
    }

    const fieldConfig = validationSchema[fieldName];
    const fieldState = formState.value.fields[fieldName];
    
    fieldState.isPending = true;
    fieldState.errors = [];

    // Проверка на обязательность
    if (fieldConfig.required && (value === null || value === undefined || value === '')) {
      fieldState.errors.push('Это поле обязательно');
      fieldState.isValid = false;
      fieldState.isPending = false;
      return false;
    }

    // Если поле не обязательно и пустое - считаем валидным
    if (!fieldConfig.required && (value === null || value === undefined || value === '')) {
      fieldState.isValid = true;
      fieldState.isPending = false;
      return true;
    }

    // Проверка правил валидации
    for (const rule of fieldConfig.rules) {
      try {
        const isValid = await rule.validator(value);
        if (!isValid) {
          fieldState.errors.push(rule.message);
        }
      } catch (error) {
        fieldState.errors.push(`Ошибка валидации: ${error}`);
      }
    }

    fieldState.isValid = fieldState.errors.length === 0;
    fieldState.isPending = false;
    
    // Обновление общего состояния формы
    updateFormValidity();
    
    return fieldState.isValid;
  };

  // Валидация всей формы
  const validateForm = async (formData: any): Promise<boolean> => {
    formState.value.isSubmitting = true;
    
    const validationPromises = Object.keys(validationSchema).map(fieldName => 
      validateField(fieldName, formData[fieldName])
    );

    const results = await Promise.all(validationPromises);
    const isValid = results.every(result => result);
    
    formState.value.isSubmitting = false;
    formState.value.isValid = isValid;
    
    return isValid;
  };

  // Обновление валидности всей формы
  const updateFormValidity = () => {
    const allFieldsValid = Object.values(formState.value.fields).every(
      field => field.isValid
    );
    formState.value.isValid = allFieldsValid;
  };

  // Установка значения поля
  const setFieldValue = (fieldName: string, value: any) => {
    if (formState.value.fields[fieldName]) {
      formState.value.fields[fieldName].isDirty = true;
      validateField(fieldName, value);
    }
  };

  // Отметить все поля как touched
  const markAllAsTouched = () => {
    Object.keys(formState.value.fields).forEach(fieldName => {
      formState.value.fields[fieldName].isTouched = true;
    });
  };

  // Сброс валидации
  const resetValidation = () => {
    Object.keys(formState.value.fields).forEach(fieldName => {
      formState.value.fields[fieldName] = {
        isValid: false,
        isDirty: false,
        isTouched: false,
        errors: [],
        isPending: false
      };
    });
    
    formState.value.isValid = false;
    formState.value.isDirty = false;
    formState.value.isSubmitting = false;
  };

  return {
    formState,
    validateField,
    validateForm,
    resetValidation,
    setFieldValue,
    markAllAsTouched
  };
}