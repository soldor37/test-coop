<template>
  <div class="order-header">
    <div class="order-header__title-container">
      <h1 class="order-header__title">
        {{ isEditMode ? 'Редактировать заказ' : 'Просмотр заказа' }}
      </h1>

      <div v-if="hasUnsavedChanges && isEditMode" class="order-header__warning">
        <div class="order-header__warning-icon">⚠️</div>
        <span class="order-header__warning-text"> У вас есть несохраненные изменения </span>
      </div>
    </div>

    <div v-if="error" class="order-header__error">
      <div class="order-header__error-icon">❌</div>
      <span class="order-header__error-text">{{ error }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'

const ordersStore = useOrdersStore()

const isEditMode = computed(() => ordersStore.isEditMode)
const hasUnsavedChanges = computed(() => ordersStore.hasUnsavedChanges)
const error = computed(() => ordersStore.error)
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.scss';
.order-header {
  &__title-container {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__title {
    font-size: 20px;
    font-weight: 600;
    color: $text-primary;

    @media (max-width: 768px) {
      font-size: 18px;
    }
  }

  &__warning {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: $background-warning;
    border: 1px solid $border-warning;
    border-radius: 6px;
  }

  &__warning-icon {
    font-size: 16px;
  }

  &__warning-text {
    font-size: 14px;
    color: $warning-color;
    font-weight: 500;
  }

  &__error {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: $background-error;
    border: 1px solid $border-error;
    border-radius: 6px;
    margin-bottom: 16px;
  }

  &__error-icon {
    font-size: 16px;
  }

  &__error-text {
    font-size: 14px;
    color: $error-color;
    font-weight: 500;
  }
}
</style>
