<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUrlSearchParams } from '@vueuse/core'
import OrderHeader from '@/components/Orders/OrderHeader.vue'
import OrderForm from '@/components/Orders/OrderForm.vue'
import OrderView from '@/components/Orders/OrderView.vue'
import { useOrdersStore } from '@/stores/orders'

const route = useRoute()
const ordersStore = useOrdersStore()

const params = useUrlSearchParams('history')

const isEditModeQuery = computed({
  get: () => params.edit === 'true',
  set: (value: boolean) => {
    if (value) {
      params.edit = 'true'
    } else {
      delete params.edit
    }
  },
})

onMounted(async () => {
  const orderId = (route.params.id as string) || '1'
  await ordersStore.fetchOrder(orderId)

  if (isEditModeQuery.value && !ordersStore.isEditMode) {
    ordersStore.startEdit()
  }
})

watch(
  () => ordersStore.isEditMode,
  (isEditMode) => {
    isEditModeQuery.value = isEditMode
  },
)

watch(isEditModeQuery, (isEditMode) => {
  if (isEditMode && !ordersStore.isEditMode) {
    ordersStore.startEdit()
  } else if (!isEditMode && ordersStore.isEditMode) {
    ordersStore.cancelEdit()
  }
})

const handleStartEdit = () => {
  ordersStore.startEdit()
}

const handleCancelEdit = () => {
  ordersStore.cancelEdit()
}

const handleSaveOrder = async () => {
  try {
    await ordersStore.saveOrder()
  } catch (error) {
    console.error('Ошибка сохранения:', error)
  }
}
</script>

<template>
  <div class="order-view">
    <OrderHeader />
    <div class="order-view__container">
      <div v-if="ordersStore.isLoading" class="order-view__loading">
        <div class="loading-spinner"></div>
        <p>Загрузка заказа...</p>
      </div>

      <OrderForm v-else-if="ordersStore.currentOrder && ordersStore.isEditMode" />

      <OrderView
        v-else-if="ordersStore.currentOrder"
        :order="ordersStore.currentOrder"
        :features="ordersStore.getAllFeatures"
      />

      <!-- Действия -->
      <div v-if="ordersStore.currentOrder" class="order-view__actions">
        <template v-if="!ordersStore.isEditMode">
          <button type="button" class="btn btn--primary" @click="handleStartEdit">
            Редактировать
          </button>
        </template>
        <template v-else>
          <button type="button" class="btn btn--secondary" @click="handleCancelEdit">
            Отменить
          </button>
          <button
            type="button"
            class="btn btn--primary"
            :disabled="!ordersStore.isFormValid || ordersStore.isLoading"
            @click="handleSaveOrder"
          >
            {{ ordersStore.isLoading ? 'Сохранение...' : 'Сохранить' }}
          </button>
        </template>
      </div>

      <div v-else-if="ordersStore.error" class="order-view__error">
        <h2>Ошибка загрузки заказа</h2>
        <p>{{ ordersStore.error }}</p>
        <button
          class="btn btn--primary"
          @click="ordersStore.fetchOrder((route.params.id as string) || '1')"
        >
          Попробовать снова
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.order-view {
  &__loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
    text-align: center;

    p {
      font-size: 18px;
      color: #666;
    }
  }

  &__container {
    background: white;
    padding: 20px;
    border-radius: 16px;
  }

  &__error {
    text-align: center;
    padding: 40px 20px;

    h2 {
      color: #e53e3e;
      margin: 0 0 16px 0;
    }

    p {
      color: #666;
      margin: 0 0 24px 0;
      font-size: 16px;
    }
  }

  &__actions {
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    margin-top: 32px;

    @media (max-width: 768px) {
      justify-content: center;
    }
  }
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1976d2;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.btn {
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &--primary {
    background: #1976d2;
    color: white;

    &:hover:not(:disabled) {
      background: #1565c0;
    }

    &:active:not(:disabled) {
      background: #0d47a1;
    }
  }

  &--secondary {
    background: #f5f5f5;
    color: #333;
    border: 1px solid #e0e0e0;

    &:hover:not(:disabled) {
      background: #eeeeee;
    }

    &:active:not(:disabled) {
      background: #e0e0e0;
    }
  }
}
</style>
