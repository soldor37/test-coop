import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { MockApi, type Order } from '@/api/mockApi'

export interface OrderFormData {
  title: string;
  city: string;
  deadline: string;
  paymentType: string;
  weight: number | null;
  description: string;
  isAdvance: boolean;
  features: string[]; // Особенности как массив строк
}

export interface ValidationErrors {
  title?: string;
  city?: string;
  deadline?: string;
  paymentType?: string;
  weight?: string;
  description?: string;
  isAdvance?: string;
  features?: string;
}

export const useOrdersStore = defineStore('orders', () => {
  // Состояние
  const currentOrder = ref<Order | null>(null);
  const originalOrderData = ref<Order | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const isEditMode = ref(false);
  const validationErrors = ref<ValidationErrors>({});

  // Computed
  const hasUnsavedChanges = computed(() => {
    if (!currentOrder.value || !originalOrderData.value) return false;
    return JSON.stringify(getFormData()) !== JSON.stringify(getOriginalFormData());
  });

  const isFormValid = computed(() => {
    return Object.keys(validationErrors.value).length === 0;
  });

  // Helpers
  const getFormData = (): OrderFormData => {
    if (!currentOrder.value) {
      return {
        title: '',
        city: '',
        deadline: '',
        paymentType: '',
        weight: null,
        description: '',
        isAdvance: false,
        features: []
      };
    }

    return {
      title: currentOrder.value.title,
      city: currentOrder.value.city,
      deadline: currentOrder.value.deadline,
      paymentType: currentOrder.value.paymentType,
      weight: currentOrder.value.weight,
      description: currentOrder.value.description,
      isAdvance: currentOrder.value.isAdvance,
      features: currentOrder.value.features || []
    };
  };

  const getOriginalFormData = (): OrderFormData => {
    if (!originalOrderData.value) {
      return {
        title: '',
        city: '',
        deadline: '',
        paymentType: '',
        weight: null,
        description: '',
        isAdvance: false,
        features: []
      };
    }

    return {
      title: originalOrderData.value.title,
      city: originalOrderData.value.city,
      deadline: originalOrderData.value.deadline,
      paymentType: originalOrderData.value.paymentType,
      weight: originalOrderData.value.weight,
      description: originalOrderData.value.description,
      isAdvance: originalOrderData.value.isAdvance,
      features: originalOrderData.value.features || []
    };
  };

  // Валидация
  const validateField = (field: keyof OrderFormData, value: string | number | boolean | null | string[]): string | null => {
    switch (field) {
      case 'title':
        if (!value || !value.toString().trim()) {
          return 'Название заказа обязательно';
        }
        if (value.toString().length > 100) {
          return 'Название заказа не должно превышать 100 символов';
        }
        break;

      case 'city':
        if (!value || !value.toString().trim()) {
          return 'Город обязателен';
        }
        break;

      case 'deadline':
        if (!value || !value.toString().trim()) {
          return 'Дедлайн обязателен';
        }
        break;

      case 'paymentType':
        if (!value || !value.toString().trim()) {
          return 'Вид оплаты обязателен';
        }
        break;

      case 'weight':
        if (value === null || value === undefined || value === '') {
          return 'Вес обязателен';
        }
        const weightNum = Number(value);
        if (isNaN(weightNum) || weightNum <= 0) {
          return 'Вес должен быть положительным числом';
        }
        if (weightNum > 10000) {
          return 'Вес не должен превышать 10000 кг';
        }
        break;
    }
    return null;
  };

  const validateForm = (formData: OrderFormData): ValidationErrors => {
    const errors: ValidationErrors = {};

    const titleError = validateField('title', formData.title);
    if (titleError) errors.title = titleError;

    const cityError = validateField('city', formData.city);
    if (cityError) errors.city = cityError;

    const deadlineError = validateField('deadline', formData.deadline);
    if (deadlineError) errors.deadline = deadlineError;

    const paymentTypeError = validateField('paymentType', formData.paymentType);
    if (paymentTypeError) errors.paymentType = paymentTypeError;

    const weightError = validateField('weight', formData.weight);
    if (weightError) errors.weight = weightError;

    return errors;
  };

  // Actions
  const fetchOrder = async (id: string) => {
    isLoading.value = true;
    error.value = null;

    try {
      const order = await MockApi.getOrderById(id);
      if (order) {
        currentOrder.value = order;
        originalOrderData.value = { ...order };

        // Загружаем из localStorage если есть сохраненные данные
        const savedData = localStorage.getItem(`order_${id}`);
        if (savedData) {
          try {
            const parsed = JSON.parse(savedData);
            currentOrder.value = { ...currentOrder.value, ...parsed };
          } catch {
            console.warn('Не удалось загрузить сохраненные данные из localStorage');
          }
        }
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ошибка загрузки заказа';
    } finally {
      isLoading.value = false;
    }
  };

  const updateOrderField = (field: keyof OrderFormData, value: string | number | boolean | null | string[]) => {
    if (!currentOrder.value) return;

    // Специальная обработка для особенностей
    if (field === 'features') {
      currentOrder.value.features = value as string[];
      // Обновляем также отдельные булевые поля для обратной совместимости
      currentOrder.value.isDesign = (value as string[]).includes('Дизайн');
      currentOrder.value.isB2B = (value as string[]).includes('B2B');
    } else {
      (currentOrder.value as Record<string, unknown>)[field] = value;
    }

    // Валидируем поле (только для полей, которые могут иметь ошибки)
    if (field in validationErrors.value) {
      const fieldError = validateField(field, value);
      if (fieldError) {
        validationErrors.value[field] = fieldError;
      } else {
        delete validationErrors.value[field];
      }
    }

    // Сохраняем в localStorage
    saveToLocalStorage();
  };

  const saveOrder = async () => {
    if (!currentOrder.value) return;

    const formData = getFormData();
    const errors = validateForm(formData);
    validationErrors.value = errors;

    if (Object.keys(errors).length > 0) {
      throw new Error('Пожалуйста, исправьте ошибки в форме');
    }

    isLoading.value = true;
    error.value = null;

    try {
      const updatedOrder = await MockApi.updateOrder(currentOrder.value.id, {
        ...formData,
        weight: formData.weight || 0,
        features: formData.features // Передаем только выбранные особенности, без "Аванса"
      });

      currentOrder.value = updatedOrder;
      originalOrderData.value = { ...updatedOrder };
      isEditMode.value = false;

      // Очищаем localStorage после успешного сохранения
      localStorage.removeItem(`order_${updatedOrder.id}`);

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ошибка сохранения заказа';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const cancelEdit = () => {
    if (!originalOrderData.value) return;

    currentOrder.value = { ...originalOrderData.value };
    validationErrors.value = {};
    isEditMode.value = false;

    if (originalOrderData.value.id) {
      localStorage.removeItem(`order_${originalOrderData.value.id}`);
    }
  };

  const startEdit = () => {
    isEditMode.value = true;
    validationErrors.value = {};
  };

  const getAllFeatures = computed<string[]>(() => {
    if (!currentOrder.value) return [];

    return [ ...(currentOrder.value.isAdvance ? ['Аванс'] : []), ...currentOrder.value.features];
  });

  const getSelectableFeatures = (): string[] => {
    if (!currentOrder.value) return [];
    return currentOrder.value.features || [];
  };

  const saveToLocalStorage = () => {
    if (!currentOrder.value) return;

    const dataToSave = {
      title: currentOrder.value.title,
      city: currentOrder.value.city,
      deadline: currentOrder.value.deadline,
      paymentType: currentOrder.value.paymentType,
      weight: currentOrder.value.weight,
      description: currentOrder.value.description,
      isAdvance: currentOrder.value.isAdvance,
      features: currentOrder.value.features || [],
      lastSaved: new Date().toISOString()
    };

    localStorage.setItem(`order_${currentOrder.value.id}`, JSON.stringify(dataToSave));
  };

  return {
    currentOrder,
    isLoading,
    error,
    isEditMode,
    validationErrors,

    hasUnsavedChanges,
    isFormValid,

    fetchOrder,
    updateOrderField,
    saveOrder,
    cancelEdit,
    startEdit,
    getAllFeatures,
    getSelectableFeatures,
    getFormData
  };
});
