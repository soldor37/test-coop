<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Order } from '@/api/mockApiOrders'
import OrderFeatures from '@/components/Orders/OrderFeatures.vue'

interface Props {
  order: Order
  features: string[]
}

const props = defineProps<Props>()

const showFullDescription = ref(false)

const truncatedDescription = computed(() => {
  if (showFullDescription.value || props.order.description.length <= 200) {
    return props.order.description
  }
  return props.order.description.substring(0, 200) + '...'
})

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}
</script>

<template>
  <div class="order-view-content">
    <!-- Название заказа -->
    <h2 class="order-view-content__title">{{ order.title }}</h2>
    <!-- Заголовок с тегами особенностей -->
    <div class="order-view-content__header">
      <OrderFeatures :features="features" />
    </div>

    <!-- Детали заказа -->
    <div class="order-view-content__details">
      <div class="order-view-content__detail-item">
        <span class="order-view-content__detail-label">Дедлайн</span>
        <span class="order-view-content__detail-value">{{ formatDate(order.deadline) }}</span>
      </div>
      <div class="order-view-content__detail-item">
        <span class="order-view-content__detail-label">Город</span>
        <span class="order-view-content__detail-value">{{ order.city }}</span>
      </div>
      <div class="order-view-content__detail-item">
        <span class="order-view-content__detail-label">Вид оплаты</span>
        <span class="order-view-content__detail-value">{{ order.paymentType }}</span>
      </div>
      <div class="order-view-content__detail-item">
        <span class="order-view-content__detail-label">Вес</span>
        <span class="order-view-content__detail-value">{{ order.weight }} кг</span>
      </div>
    </div>

    <!-- Описание заказа -->
    <div class="order-view-content__description">
      <h3 class="order-view-content__description-title">Описание заказа</h3>
      <p class="order-view-content__description-text">
        {{ truncatedDescription }}
        <button
          v-if="order.description.length > 200 && !showFullDescription"
          @click="showFullDescription = true"
          class="order-view-content__read-more"
        >
          Читать дальше ↓
        </button>
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.order-view-content {
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__header {
    margin-bottom: 32px;
  }

  &__details {
    display: flex;
    flex-wrap: wrap;
    gap: 60px;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 32px;
    }
  }

  &__detail-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 0 0 auto;
    min-width: fit-content;
  }

  &__detail-label {
    font-size: 16px;
    color: #2f333f;
    font-weight: 400;
  }

  &__detail-value {
    font-size: 16px;
    color: #2f333f;
    font-weight: 600;
  }

  &__title {
    text-align: center;
    font-weight: 600;
    font-size: 20px;
    line-height: 140%;
    letter-spacing: 0%;
    color: #16181e;
    margin: 0;
    height: 28px;
    @media (max-width: 768px) {
      font-size: 20px;
    }
  }

  &__description {
    margin-bottom: 32px;
  }

  &__description-title {
    font-size: 16px;
    font-weight: 400;
    margin: 0 0 4px 0;
    color: #2f333f;
  }

  &__description-text {
    font-size: 14px;
    font-weight: 500;
    line-height: 1.6;
    color: #2f333f;
    margin: 0;
  }

  &__read-more {
    background: none;
    border: none;
    color: #1976d2;
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
    font-size: inherit;
    padding: 0;
    margin-left: 4px;
    transition: color 0.2s;

    &:hover {
      color: #1565c0;
      text-decoration: underline;
    }
  }
}
</style>
