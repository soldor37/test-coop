import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { MockApi, type Order } from '@/api/mockApiOrders'
import { useOrderValidation, type OrderFormData } from '@/composables/useOrderValidation'

const ORDER_STORAGE_PREFIX = 'order_'
const ADVANCE_FEATURE = 'Аванс'

export const useOrdersStore = defineStore('orders', () => {
  const validation = useOrderValidation()

  const currentOrder = ref<Order | null>(null);
  const originalOrderData = ref<Order | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const isEditMode = ref(false);


  const hasUnsavedChanges = computed(() => {
    if (!currentOrder.value || !originalOrderData.value) return false;
    return JSON.stringify(getFormData()) !== JSON.stringify(getOriginalFormData());
  });

  const isFormValid = computed(() => validation.isFormValid.value);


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




  const fetchOrder = async (id: string) => {
    isLoading.value = true;
    error.value = null;

    try {
      const order = await MockApi.getOrderById(id);
      if (order) {
        currentOrder.value = order;
        originalOrderData.value = { ...order };

        const savedData = localStorage.getItem(`${ORDER_STORAGE_PREFIX}${id}`);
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

    if (field === 'features') {
      currentOrder.value.features = value as string[];

      currentOrder.value.isDesign = (value as string[]).includes('Дизайн');
      currentOrder.value.isB2B = (value as string[]).includes('B2B');
    } else {
      (currentOrder.value as Record<string, unknown>)[field] = value;
    }


    // Валидируем поле при изменении
    validation.validateAndUpdateField(field, value);

    saveToLocalStorage();
  };

  const saveOrder = async () => {
    if (!currentOrder.value) return;

    const formData = getFormData();
    const errors = validation.validateForm(formData);
    validation.setValidationErrors(errors);

    if (Object.keys(errors).length > 0) {
      throw new Error('Пожалуйста, исправьте ошибки в форме');
    }

    isLoading.value = true;
    error.value = null;

    try {
      const updatedOrder = await MockApi.updateOrder(currentOrder.value.id, {
        ...formData,
        weight: formData.weight || 0,
        features: formData.features
      });

      currentOrder.value = updatedOrder;
      originalOrderData.value = { ...updatedOrder };
      isEditMode.value = false;

      localStorage.removeItem(`${ORDER_STORAGE_PREFIX}${updatedOrder.id}`);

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
    validation.clearValidationErrors();
    isEditMode.value = false;

    if (originalOrderData.value.id) {
      localStorage.removeItem(`${ORDER_STORAGE_PREFIX}${originalOrderData.value.id}`);
    }
  };

  const startEdit = () => {
    isEditMode.value = true;
    validation.clearValidationErrors();
  };

  const getAllFeatures = computed<string[]>(() => {
    if (!currentOrder.value) return [];

    return [ ...(currentOrder.value.isAdvance ? [ADVANCE_FEATURE] : []), ...currentOrder.value.features];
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

    localStorage.setItem(`${ORDER_STORAGE_PREFIX}${currentOrder.value.id}`, JSON.stringify(dataToSave));
  };

  return {
    currentOrder,
    isLoading,
    error,
    isEditMode,
    validationErrors: validation.validationErrors,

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
