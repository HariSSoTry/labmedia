import { ref } from 'vue';

export function useFormSubmit() {
  const isSubmitting = ref(false);
  const submitError = ref('');
  const submitSuccess = ref(false);

  // Имитация API вызова
  const mockApiCall = (data: any): Promise<{ success: boolean; message: string; data: any }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const shouldFail = Math.random() < 0.1;
        
        if (shouldFail) {
          reject(new Error('Сервер временно недоступен. Попробуйте позже.'));
        } else {
          resolve({
            success: true,
            message: 'Данные успешно получены',
            data: {
              id: Math.random().toString(36).substr(2, 9),
              timestamp: new Date().toISOString(),
              userData: data
            }
          });
        }
      }, 1500);
    });
  };

  const submitForm = async (formData: any) => {
    isSubmitting.value = true;
    submitError.value = '';
    submitSuccess.value = false;

    try {
      console.log('📤 Отправка данных формы:', formData);
      const response = await mockApiCall(formData);
      console.log('✅ Ответ сервера:', response);
      
      submitSuccess.value = true;
      console.log('🎉 Форма успешно отправлена!');
      
      return response;
    } catch (error) {
      console.error('❌ Ошибка при отправке формы:', error);
      submitError.value = error instanceof Error ? error.message : 'Неизвестная ошибка';
      throw error;
    } finally {
      isSubmitting.value = false;
    }
  };

  const resetState = () => {
    isSubmitting.value = false;
    submitError.value = '';
    submitSuccess.value = false;
  };

  return {
    isSubmitting,
    submitError,
    submitSuccess,
    submitForm,
    resetState
  };
}