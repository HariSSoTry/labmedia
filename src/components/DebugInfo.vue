<template>
  <div class="debug-info">
    <h3>📊 Отладочная информация:</h3>
    
    <div class="debug-section">
      <h4>Состояние формы:</h4>
      <div class="debug-item">
        <span class="label">Валидность формы:</span>
        <span :class="['value', formState.isValid ? 'valid' : 'invalid']">
          {{ formState.isValid ? '✅' : '❌' }}
        </span>
      </div>
      <div class="debug-item">
        <span class="label">Отправка:</span>
        <span class="value">{{ formState.isSubmitting ? 'В процессе' : 'Не отправляется' }}</span>
      </div>
    </div>

    <div class="debug-section">
      <h4>Поля формы:</h4>
      <div class="debug-item" v-for="(fieldState, fieldName) in formState.fields" :key="fieldName">
        <span class="label">{{ fieldName }}:</span>
        <span :class="['value', fieldState.isValid ? 'valid' : 'invalid']">
          {{ fieldState.isValid ? '✅' : '❌' }}
          (touched: {{ fieldState.isTouched }}, dirty: {{ fieldState.isDirty }})
        </span>
        <div v-if="fieldState.errors.length" class="errors">
          Ошибки: {{ fieldState.errors.join(', ') }}
        </div>
      </div>
    </div>

    <div class="debug-section">
      <h4>Данные формы:</h4>
      <pre class="form-data">{{ formattedFormData }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FormValidationState } from '@/types/validation';

interface Props {
  formData: any;
  formState: FormValidationState;
}

const props = defineProps<Props>();

const formattedFormData = computed(() => {
  return JSON.stringify(props.formData, null, 2);
});
</script>

<style scoped>
.debug-info {
  margin-top: 2rem;
  padding: 1rem;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
}

.debug-info h3 {
  margin: 0 0 1rem 0;
  color: #495057;
  font-family: inherit;
}

.debug-info h4 {
  margin: 0 0 0.5rem 0;
  color: #6c757d;
  font-family: inherit;
  font-size: 0.9rem;
}

.debug-section {
  margin-bottom: 1rem;
}

.debug-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
}

.label {
  font-weight: 600;
  color: #495057;
  min-width: 120px;
}

.value {
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
  font-weight: 500;
}

.value.valid {
  background: #d4edda;
  color: #155724;
}

.value.invalid {
  background: #f8d7da;
  color: #721c24;
}

.errors {
  width: 100%;
  color: #dc3545;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  padding-left: 1rem;
}

.form-data {
  background: #e9ecef;
  padding: 0.75rem;
  border-radius: 5px;
  overflow-x: auto;
  margin: 0;
  font-size: 0.8rem;
}
</style>