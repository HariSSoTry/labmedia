<template>
  <form @submit.prevent="handleSubmit" class="user-form">
    <FormField
      v-model="formData.email"
      label="Email:"
      type="email"
      :field-state="formState.fields.email"
      @blur="markFieldTouched('email')"
      @input="handleInput('email')"
    />
    
    <FormField
      v-model="formData.password"
      label="Пароль:"
      type="password"
      :field-state="formState.fields.password"
      :show-strength="true"
      :password-strength="passwordStrength"
      :has-valid-characters="hasValidCharacters"
      @blur="markFieldTouched('password')"
      @input="handleInput('password')"
    />

    <SubmitButton
      :disabled="!formState.isValid || isSubmitting"
      :is-submitting="isSubmitting"
    />

    <FormMessages
      :error="submitError"
      :success="submitSuccess"
    />

    <DebugInfo
      v-if="showDebugInfo"
      :form-data="formData"
      :form-state="formState"
    />

    <button type="button" @click="toggleDebugInfo" class="debug-btn">
      {{ showDebugInfo ? 'Скрыть отладку' : 'Показать отладку' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useFormValidation } from '@/composables/useFormValidation';
import { useFormSubmit } from '@/composables/useFormSubmit';
import { usePasswordStrength } from '@/composables/usePasswordStrength';
import FormField from './FormField.vue';
import SubmitButton from './SubmitButton.vue';
import FormMessages from './FormMessages.vue';
import DebugInfo from './DebugInfo.vue';

// Инициализация композаблов
const { formState, validateForm, markAllAsTouched, setupFieldWatchers } = useFormValidation();
const { isSubmitting, submitError, submitSuccess, submitForm } = useFormSubmit();
const { strength, hasValidCharacters, updatePassword } = usePasswordStrength();

// Состояние компонента
const showDebugInfo = ref(false);
const formData = reactive({
  email: '',
  password: ''
});

// Настройка watchers
setupFieldWatchers(formData);

// Обработчики
const handleInput = (fieldName: string) => {
  if (!formState.value.fields[fieldName].isTouched) {
    formState.value.fields[fieldName].isTouched = true;
  }
  
  // Обновляем силу пароля при вводе
  if (fieldName === 'password') {
    updatePassword(formData.password);
  }
};

const markFieldTouched = (fieldName: string) => {
  formState.value.fields[fieldName].isTouched = true;
};

const toggleDebugInfo = () => {
  showDebugInfo.value = !showDebugInfo.value;
};

const handleSubmit = async () => {
  markAllAsTouched();
  
  const isValid = await validateForm(formData);
  if (!isValid) {
    console.log('❌ Форма невалидна');
    return;
  }

  await submitForm(formData);
};

// Computed properties
const passwordStrength = strength;
</script>

<style scoped>
.user-form {
  max-width: 400px;
  margin: 0 auto;
}

.debug-btn {
  width: 100%;
  padding: 0.5rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

.debug-btn:hover {
  background: #5a6268;
}
</style>