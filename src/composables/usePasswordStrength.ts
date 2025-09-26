import { ref, computed } from 'vue';

export interface PasswordStrength {
  score: number;
  level: 'weak' | 'medium' | 'strong';
  text: string;
}

export function usePasswordStrength() {
  const password = ref('');

  // Проверяет, содержит ли пароль только допустимые символы (английские буквы, цифры, спецсимволы)
  const hasValidCharacters = computed(() => {
    if (!password.value) return true; // Пустая строка считается валидной
    return /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]*$/.test(password.value);
  });

  // Проверяет, есть ли недопустимые символы
  const hasInvalidCharacters = computed(() => {
    if (!password.value) return false; // Пустая строка не содержит недопустимых символов
    return !hasValidCharacters.value;
  });

  // Основная функция оценки сложности (учитывает только допустимые символы)
  const strength = computed((): PasswordStrength => {
    if (!password.value) {
      return { score: 0, level: 'weak', text: 'Введите пароль' };
    }

    if (hasInvalidCharacters.value) {
      return { score: 0, level: 'weak', text: 'Недопустимые символы' };
    }

    let score = 0;
    const pass = password.value;

    // Длина пароля
    if (pass.length >= 8) score += 1;
    if (pass.length >= 12) score += 1;

    // Наличие разных типов символов (только английские)
    if (/[a-z]/.test(pass)) score += 1;    // строчные английские
    if (/[A-Z]/.test(pass)) score += 1;    // заглавные английские
    if (/\d/.test(pass)) score += 1;       // цифры
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pass)) score += 1; // спецсимволы

    const level = score <= 2 ? 'weak' : score <= 3 ? 'medium' : 'strong';
    const text = score <= 2 ? 'Слабый' : score <= 3 ? 'Средний' : 'Сильный';

    return { score, level, text };
  });

  const updatePassword = (newPassword: string) => {
    password.value = newPassword;
  };

  return {
    password,
    strength,
    hasValidCharacters,
    hasInvalidCharacters,
    updatePassword
  };
}