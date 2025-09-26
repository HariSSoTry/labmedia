import { watch } from 'vue';
import { useValidation } from './useValidation';
import { validators } from '@/utils/validators';

export function useFormValidation() {
  // Схема валидации
  const validationSchema = {
    email: {
      required: true,
      rules: [
        validators.email('Некорректный формат email'),
      ]
    },
    password: {
      required: true,
      rules: [
        validators.minLength(6, 'Пароль должен быть не менее 6 символов'),
        validators.pattern(/[A-Z]/, 'Пароль должен содержать заглавную английскую букву'),
        validators.pattern(/\d/, 'Пароль должен содержать цифру'),
        validators.pattern(/[!@#$%^&*(),.?":{}|<>]/, 'Пароль должен содержать специальный символ'),
        // Добавляем валидацию на английские символы
        {
          validator: (value: string) => /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]*$/.test(value),
          message: 'Пароль должен содержать только английские буквы, цифры и специальные символы'
        }
      ]
    }
  };

  const { formState, validateField, validateForm, markAllAsTouched } = 
    useValidation(validationSchema);

  // Дебаунсинг для валидации
  const createDebouncedValidator = (fieldName: string) => {
    let timeout: NodeJS.Timeout;
    
    return (value: string) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (formState.value.fields[fieldName].isTouched) {
          validateField(fieldName, value);
        }
      }, 300);
    };
  };

  const debouncedEmailValidation = createDebouncedValidator('email');
  const debouncedPasswordValidation = createDebouncedValidator('password');

  // Watcher для реактивной валидации
  const setupFieldWatchers = (formData: { email: string; password: string }) => {
    watch(
      () => formData.email,
      (newEmail) => debouncedEmailValidation(newEmail)
    );

    watch(
      () => formData.password,
      (newPassword) => debouncedPasswordValidation(newPassword)
    );
  };

  return {
    formState,
    validateField,
    validateForm,
    markAllAsTouched,
    setupFieldWatchers
  };
}