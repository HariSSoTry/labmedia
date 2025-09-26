import { ref, Ref } from 'vue';

export interface ApiRequestConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, any>;
}

export interface ApiResponse<T = any> {
  data: T | null;
  status: number;
  statusText: string;
  headers: Record<string, string>;
}

export interface UseApiReturn<T = any> {
  data: Ref<T | null>;
  error: Ref<string | null>;
  isLoading: Ref<boolean>;
  isSuccess: Ref<boolean>;
  status: Ref<number | null>;
  execute: (config: ApiRequestConfig) => Promise<ApiResponse<T>>;
  reset: () => void;
}

export function useApi<T = any>(): UseApiReturn<T> {
  const data = ref<T | null>(null) as Ref<T | null>;
  const error = ref<string | null>(null);
  const isLoading = ref(false);
  const isSuccess = ref(false);
  const status = ref<number | null>(null);

  const execute = async (config: ApiRequestConfig): Promise<ApiResponse<T>> => {
    // Сброс состояния
    error.value = null;
    isLoading.value = true;
    isSuccess.value = false;
    status.value = null;

    try {
      // Подготовка параметров запроса
      let url = config.url;
      
      // Добавление query параметров
      if (config.params) {
        const searchParams = new URLSearchParams();
        Object.entries(config.params).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            searchParams.append(key, String(value));
          }
        });
        const queryString = searchParams.toString();
        if (queryString) {
          url += `?${queryString}`;
        }
      }

      const requestConfig: RequestInit = {
        method: config.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...config.headers
        }
      };

      // Добавление тела запроса для методов, отличных от GET
      if (config.body && requestConfig.method !== 'GET') {
        requestConfig.body = JSON.stringify(config.body);
      }

      const response = await fetch(url, requestConfig);
      
      // Обновление статуса
      status.value = response.status;
      
      let responseData: T | null = null;
      
      // Парсинг ответа только если есть контент
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else if (response.status !== 204) { // 204 No Content
        responseData = await response.text() as any;
      }

      data.value = responseData;
      
      // Собираем заголовки вручную
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      isSuccess.value = true;
      error.value = null;

      return {
        data: responseData,
        status: response.status,
        statusText: response.statusText,
        headers
      };

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Неизвестная ошибка';
      isSuccess.value = false;
      
      return {
        data: null,
        status: status.value || 0,
        statusText: 'Error',
        headers: {}
      };
    } finally {
      isLoading.value = false;
    }
  };

  const reset = () => {
    data.value = null;
    error.value = null;
    isLoading.value = false;
    isSuccess.value = false;
    status.value = null;
  };

  return {
    data,
    error,
    isLoading,
    isSuccess,
    status,
    execute,
    reset
  };
}