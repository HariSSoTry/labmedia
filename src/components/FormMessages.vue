<template>
  <div class="form-messages">
    <div v-if="error" class="api-error">
      <span class="error-icon">❌</span>
      <span class="error-text">Ошибка: {{ error }}</span>
    </div>
    
    <div v-if="success" class="api-success">
      <span class="success-icon">✅</span>
      <span class="success-text">Форма успешно отправлена! Данные в консоли.</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  error?: string;
  success?: boolean;
}

defineProps<Props>();
</script>

<style scoped>
.form-messages {
  margin-bottom: 1rem;
}

.api-error {
  color: #dc3545;
  padding: 0.75rem;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.api-success {
  color: #155724;
  padding: 0.75rem;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.error-icon, .success-icon {
  font-size: 1.2rem;
}

.error-text, .success-text {
  font-weight: 500;
}
</style>