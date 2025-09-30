<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
</script>

<template>
  <DefaultLayout>
    <div class="order-view">
      <h1 class="order-view__title">Просмотр заказа</h1>

      <div class="order-view__features">
        <p class="order-view__features-text">Это выбранные особенности</p>
        <div class="order-view__tags">
          <span class="tag tag--green">Аванс</span>
          <span class="tag tag--gray">Дизайн</span>
          <span class="tag tag--gray">B2B</span>
        </div>
      </div>

      <div class="order-view__details">
        <div class="order-view__detail-item">
          <span class="order-view__detail-label">Дедлайн:</span>
          <span class="order-view__detail-value">04.06.2025</span>
        </div>
        <div class="order-view__detail-item">
          <span class="order-view__detail-label">Город:</span>
          <span class="order-view__detail-value">Москва</span>
        </div>
        <div class="order-view__detail-item">
          <span class="order-view__detail-label">Вид оплаты:</span>
          <span class="order-view__detail-value">Материал</span>
        </div>
        <div class="order-view__detail-item">
          <span class="order-view__detail-label">Вес:</span>
          <span class="order-view__detail-value">200 кг</span>
        </div>
      </div>

      <h2 class="order-view__order-title">Полное название заказа</h2>

      <div class="order-view__description">
        <h3 class="order-view__description-title">Описание заказа</h3>
        <p class="order-view__description-text">
          Необходимо создать корпоративный стиль для нашей компании.
          Включает в себя логотип, цветовую схему, типографику,
          паттерны и макеты для различных материалов.
          <a href="#" class="order-view__read-more">Читать дальше ↓</a>
        </p>
      </div>

      <div class="order-view__actions">
        <button class="btn btn--primary">Редактировать</button>
      </div>
    </div>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
.order-view {
  color: #333;

  &__title {
    font-size: 28px;
    font-weight: 600;
    margin: 0 0 24px 0;
    color: #333;

    @media (max-width: 768px) {
      font-size: 24px;
    }
  }

  &__features {
    margin-bottom: 32px;
  }

  &__features-text {
    font-size: 16px;
    color: #666;
    margin: 0 0 12px 0;
  }

  &__tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  &__details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 32px;
    padding: 20px;
    background: #fafafa;
    border-radius: 8px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__detail-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__detail-label {
    font-size: 14px;
    color: #666;
    font-weight: 500;
  }

  &__detail-value {
    font-size: 16px;
    color: #333;
    font-weight: 600;
  }

  &__order-title {
    font-size: 24px;
    font-weight: 600;
    text-align: center;
    margin: 32px 0;
    color: #333;

    @media (max-width: 768px) {
      font-size: 20px;
    }
  }

  &__description {
    margin-bottom: 32px;
  }

  &__description-title {
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 12px 0;
    color: #333;
  }

  &__description-text {
    font-size: 16px;
    line-height: 1.6;
    color: #666;
    margin: 0;
  }

  &__read-more {
    color: #1976d2;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: #1565c0;
      text-decoration: underline;
    }
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 32px;

    @media (max-width: 768px) {
      justify-content: center;
    }
  }
}

.tag {
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;

  &--green {
    background: #e8f5e8;
    color: #2e7d32;
  }

  &--gray {
    background: #f5f5f5;
    color: #666;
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

  &--primary {
    background: #1976d2;
    color: white;

    &:hover {
      background: #1565c0;
    }

    &:active {
      background: #0d47a1;
    }
  }
}
</style>
