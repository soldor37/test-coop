<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import type { OrderFormData } from '@/composables/useOrderValidation'
import BaseInput from '@/components/Common/BaseInput.vue'
import BaseSelect from '@/components/Common/BaseSelect.vue'
import BaseTextarea from '@/components/Common/BaseTextarea.vue'
import BaseCheckbox from '@/components/Common/BaseCheckbox.vue'
import BaseMultiSelect from '@/components/Common/BaseMultiSelect.vue'

const ordersStore = useOrdersStore()

const validationErrors = computed(() => ordersStore.validationErrors)

// Реактивные данные формы
const formData = ref<OrderFormData>({
  title: '',
  city: '',
  deadline: '',
  paymentType: '',
  weight: null,
  description: '',
  isAdvance: false,
  features: [],
})

// Синхронизация данных формы с стором
watch(
  () => ordersStore.currentOrder,
  (order) => {
    if (order) {
      formData.value = ordersStore.getFormData()
    }
  },
  { immediate: true, deep: true },
)

// Опции для селектов
const weightOptions = [
  { value: 50, label: '50 кг' },
  { value: 100, label: '100 кг' },
  { value: 200, label: '200 кг' },
  { value: 500, label: '500 кг' },
  { value: 1000, label: '1000 кг' },
  { value: 2000, label: '2000 кг' },
  { value: 5000, label: '5000 кг' },
  { value: 10000, label: '10000 кг' },
]

const paymentTypeOptions = [
  { value: 'Материал', label: 'Материал' },
  { value: 'Денежные средства', label: 'Денежные средства' },
  { value: 'Бартер', label: 'Бартер' },
  { value: 'Рассрочка', label: 'Рассрочка' },
]

const featuresOptions = [
  { value: 'Дизайн', label: 'Дизайн' },
  { value: 'B2B', label: 'B2B' },
  { value: 'Срочный заказ', label: 'Срочный заказ' },
  { value: 'VIP-клиент', label: 'VIP-клиент' },
  { value: 'Эксклюзив', label: 'Эксклюзив' },
]

// Методы
const updateField = (
  field: keyof OrderFormData,
  value: string | number | boolean | null | string[] | undefined,
) => {
  if (value !== undefined) {
    formData.value[field] = value
    ordersStore.updateOrderField(field, value)
  }
}

const handleSubmit = async () => {
  try {
    await ordersStore.saveOrder()
  } catch (error) {
    console.error('Ошибка сохранения:', error)
  }
}
</script>
<template>
  <form class="order-form" @submit.prevent="handleSubmit">
    <div class="order-form__grid">
      <!-- Название заказа -->
      <div class="order-form__field">
        <BaseInput
          v-model="formData.title"
          label="Название заказа"
          placeholder="Введите название заказа"
          required
          :error-message="validationErrors.title"
          @update:model-value="updateField('title', $event)"
        />
      </div>

      <!-- Вес -->
      <div class="order-form__field">
        <BaseSelect
          v-model="formData.weight"
          label="Вес"
          placeholder="Выберите вес"
          required
          :options="weightOptions"
          :error-message="validationErrors.weight"
          @update:model-value="updateField('weight', $event)"
        />
      </div>

      <!-- Город -->
      <div class="order-form__field">
        <BaseInput
          v-model="formData.city"
          label="Город"
          placeholder="Введите город"
          required
          :error-message="validationErrors.city"
          @update:model-value="updateField('city', $event)"
        />
      </div>

      <!-- Дедлайн -->
      <div class="order-form__field">
        <BaseInput
          v-model="formData.deadline"
          type="date"
          label="Дедлайн"
          required
          :error-message="validationErrors.deadline"
          @update:model-value="updateField('deadline', $event)"
        />
      </div>

      <!-- Вид оплаты -->
      <div class="order-form__field order-form__field--full">
        <BaseSelect
          v-model="formData.paymentType"
          label="Вид оплаты"
          placeholder="Выберите вид оплаты"
          required
          :options="paymentTypeOptions"
          :error-message="validationErrors.paymentType"
          @update:model-value="updateField('paymentType', $event)"
        />
      </div>

      <!-- Чекбокс Аванс -->
      <div class="order-form__field">
        <BaseCheckbox
          v-model="formData.isAdvance"
          label="Аванс"
          @update:model-value="updateField('isAdvance', $event)"
        />
      </div>

      <!-- Мультиселект особенностей в режиме редактирования -->
      <div class="order-form__field order-form__field--full">
        <BaseMultiSelect
          v-model="formData.features"
          label="Особенности"
          placeholder="Выберите особенности заказа"
          :options="featuresOptions"
          @update:model-value="updateField('features', $event)"
        />
      </div>

      <!-- Описание заказа -->
      <div class="order-form__field order-form__field--full">
        <BaseTextarea
          v-model="formData.description"
          label="Описание заказа"
          placeholder="Введите описание заказа"
          :rows="6"
          :max-length="500"
          @update:model-value="updateField('description', $event)"
        />
      </div>
    </div>
  </form>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/variables.scss';
.order-form {
  &__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 32px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__field {
    &--full {
      grid-column: 1 / -1;
    }
  }

  &__label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: $text-primary;
    margin-bottom: 8px;
  }
}
</style>
