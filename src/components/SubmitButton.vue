<template>
  <button 
    type="submit" 
    :disabled="disabled"
    class="submit-btn"
    :class="{ 'submitting': isSubmitting }"
  >
    <span class="button-content">
      <span v-if="isSubmitting" class="spinner">⏳</span>
      {{ buttonText }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  disabled?: boolean;
  isSubmitting?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  isSubmitting: false
});

const buttonText = computed(() => {
  return props.isSubmitting ? 'Отправка...' : 'Отправить';
});
</script>

<style scoped>
.submit-btn {
  width: 100%;
  padding: 0.75rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  position: relative;
}

.submit-btn:hover:not(:disabled) {
  background: #0056b3;
  transform: translateY(-1px);
}

.submit-btn:disabled {
  background: #6c757d;
  cursor: not-allowed;
  transform: none;
}

.submit-btn.submitting {
  background: #0056b3;
}

.button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>