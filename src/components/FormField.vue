<template>
  <div class="form-group">
    <label>{{ label }}</label>
    <input 
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="$emit('blur')"
      :type="type"
      :class="fieldClasses"
    />
    
    <FieldMessages
      :field-state="fieldState"
      :show-strength="showStrength"
      :password-strength="passwordStrength"
      :has-valid-characters="hasValidCharacters"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldValidationState } from '@/types/validation';
import type { PasswordStrength } from '@/composables/usePasswordStrength';
import FieldMessages from './FieldMessages.vue';

interface Props {
  modelValue: string;
  label: string;
  type?: string;
  fieldState: FieldValidationState;
  showStrength?: boolean;
  passwordStrength?: PasswordStrength;
  hasValidCharacters?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  showStrength: false
});

defineEmits<{
  'update:modelValue': [value: string],
  'blur': []
}>();

const fieldClasses = computed(() => ({
  'error': props.fieldState.isTouched && !props.fieldState.isValid,
  'success': props.fieldState.isTouched && props.fieldState.isValid && props.modelValue.length > 0
}));
</script>

<style scoped>
.form-group {
  margin-bottom: 1.5rem;
  position: relative;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

input.error {
  border-color: #dc3545;
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
}

input.success {
  border-color: #28a745;
  box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1);
}
</style>