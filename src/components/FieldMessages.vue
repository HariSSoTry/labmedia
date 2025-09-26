<template>
  <div class="field-messages">
    <!-- Сообщения об ошибках -->
    <div v-if="shouldShowErrors" class="errors">
      <span v-for="error in fieldState.errors" :key="error">
        {{ error }}
      </span>
    </div>
    
    <!-- Сообщение об успехе -->
    <div v-if="showSuccessMessage" class="success-message">
      ✓ Поле заполнено корректно
    </div>
    
    <!-- Индикатор сложности пароля -->
    <div v-if="showPasswordStrength && passwordStrength" class="password-strength">
      <div class="strength-indicator">
        <div class="strength-bar" :class="passwordStrength.level"></div>
      </div>
      <div class="strength-text">
        <span v-if="passwordStrength.text === 'Введите пароль'">
          Введите пароль
        </span>
        <span v-else-if="passwordStrength.text === 'Недопустимые символы'" class="invalid-chars-warning">
          Недопустимые символы (только английские буквы)
        </span>
        <span v-else>
          Сложность: {{ passwordStrength.text }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldValidationState } from '@/types/validation';
import type { PasswordStrength } from '@/composables/usePasswordStrength';

interface Props {
  fieldState: FieldValidationState;
  showStrength?: boolean;
  passwordStrength?: PasswordStrength;
  hasValidCharacters?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showStrength: false
});

const shouldShowErrors = computed(() => {
  return props.fieldState.isTouched && props.fieldState.errors.length > 0;
});

const showSuccessMessage = computed(() => {
  return props.fieldState.isTouched && props.fieldState.isValid;
});

const showPasswordStrength = computed(() => {
  return props.showStrength;
});

// Явно проверяем, что passwordStrength существует
const passwordStrength = computed(() => {
  return props.passwordStrength;
});
</script>

<style scoped>
.field-messages {
  margin-top: 0.5rem;
}

.errors {
  color: #dc3545;
  font-size: 0.875rem;
}

.errors span {
  display: block;
  margin-bottom: 0.25rem;
}

.success-message {
  color: #28a745;
  font-size: 0.875rem;
  font-weight: 500;
}

.password-strength {
  margin-top: 0.5rem;
}

.strength-indicator {
  height: 4px;
  background: #e9ecef;
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 0.25rem;
}

.strength-bar {
  height: 100%;
  transition: all 0.3s ease;
}

.strength-bar.weak {
  width: 0%;
  background: #e9ecef;
}

.strength-bar.medium {
  width: 66%;
  background: #ffc107;
}

.strength-bar.strong {
  width: 100%;
  background: #28a745;
}

.strength-text {
  font-size: 0.75rem;
  color: #6c757d;
}

.invalid-chars-warning {
  color: #dc3545;
  font-weight: 600;
}
</style>