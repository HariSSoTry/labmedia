<template>
  <div class="app">
    <main class="main">
      <!-- Секция валидации формы -->
      <section class="section">
        <h2>📋 Валидация формы</h2>
        <div class="demo-container">
          <UserForm />
        </div>
      </section>

      <!-- Секция тестирования API -->
      <section class="section">
        <h2>🌐 Тестирование HTTP-запросов</h2>
        <div class="demo-container">
          <div class="api-controls">
            <input 
              v-model="apiUrl" 
              placeholder="URL для тестирования"
              class="url-input"
            />
            <div class="button-group">
              <button @click="testApiCall" :disabled="apiDemo.isLoading.value" class="btn btn-primary">
                {{ apiDemo.isLoading.value ? 'Загрузка...' : 'Выполнить запрос' }}
              </button>
              <button @click="clearApiResponse" class="btn btn-secondary">
                Очистить
              </button>
            </div>
          </div>

          <div class="api-status">
            <div class="status-item">
              <span class="label">Статус:</span>
              <span :class="['status', 
                apiDemo.isLoading.value ? 'loading' : 
                apiDemo.isSuccess.value ? 'success' : 
                apiDemo.error.value ? 'error' : 'idle'
              ]">
                {{ apiDemo.isLoading.value ? '⏳ Загрузка' : 
                   apiDemo.isSuccess.value ? '✅ Успех' : 
                   apiDemo.error.value ? '❌ Ошибка' : '⏸️ Ожидание' }}
              </span>
            </div>
            
            <div v-if="apiDemo.status.value" class="status-item">
              <span class="label">Код ответа:</span>
              <span class="status-code">{{ apiDemo.status.value }}</span>
            </div>
            
            <div v-if="apiDemo.error.value" class="status-item">
              <span class="label">Ошибка:</span>
              <span class="error-message">{{ apiDemo.error.value }}</span>
            </div>
          </div>

          <div v-if="responseData" class="response-container">
            <h3>Ответ сервера:</h3>
            <pre class="response-data">{{ responseData }}</pre>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import UserForm from './components/UserForm.vue';
import { useApi } from './composables/useApi';

// Для демонстрации API композабела
const apiDemo = useApi();
const apiUrl = ref('https://jsonplaceholder.typicode.com/posts');
const responseData = ref('');

const testApiCall = async () => {
  await apiDemo.execute({
    url: apiUrl.value,
    method: 'GET'
  });
  
  if (apiDemo.data.value) {
    responseData.value = JSON.stringify(apiDemo.data.value, null, 2);
  }
};

const clearApiResponse = () => {
  apiDemo.reset();
  responseData.value = '';
};
</script>

<style scoped>
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.section {
  margin-bottom: 40px;
  padding: 30px;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #667eea;
}

.section h2 {
  margin: 0 0 20px 0;
  color: #2c3e50;
  font-size: 1.8rem;
}

.demo-container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* Стили для API тестера */
.api-controls {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
}

.url-input {
  flex: 1;
  min-width: 300px;
  padding: 10px;
  border: 2px solid #e9ecef;
  border-radius: 5px;
  font-size: 14px;
}

.url-input:focus {
  outline: none;
  border-color: #667eea;
}

.button-group {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #5a6fd8;
}

.btn-primary:disabled {
  background: #b0b7e0;
  cursor: not-allowed;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
}

.api-status {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.label {
  font-weight: 600;
  color: #495057;
}

.status {
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
}

.status.loading {
  background: #fff3cd;
  color: #856404;
}

.status.success {
  background: #d1edff;
  color: #155724;
}

.status.error {
  background: #f8d7da;
  color: #721c24;
}

.status.idle {
  background: #e2e3e5;
  color: #383d41;
}

.status-code {
  font-family: 'Courier New', monospace;
  background: #f8f9fa;
  padding: 4px 8px;
  border-radius: 3px;
  border: 1px solid #dee2e6;
}

.error-message {
  color: #dc3545;
  font-weight: 600;
}

.response-container {
  margin-top: 20px;
}

.response-container h3 {
  margin: 0 0 10px 0;
  color: #495057;
}

.response-data {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 5px;
  padding: 15px;
  max-height: 300px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.4;
}

/* Адаптивность */
@media (max-width: 768px) {
  .app {
    padding: 10px;
  }
  
  .section {
    padding: 20px;
  }
  
  .api-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .url-input {
    min-width: auto;
  }
  
  .button-group {
    justify-content: center;
  }
}
</style>