<script setup lang="ts"></script>

<template>
  <header class="app-header">
    <div class="app-header__content">
      <div class="app-header__left">
        <slot name="left" />
      </div>

      <div class="app-header__right">
        <div class="user-info">
          <div class="user-info__icons">
            <div class="icon icon--chat">💬</div>
            <div class="icon icon--bell">🔔</div>
            <div class="icon icon--profile">👤</div>
          </div>
          <div class="user-info__details">
            <div class="user-info__name">Иванов Иван</div>
            <div class="user-info__role">Сотрудник</div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 40px;
  position: relative;
  box-shadow: 0px 2px 8px 0px #0000000A;
  border-radius: 0 0 8px 8px;
  &__content {
    margin: 0 auto;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__right {
    display: flex;
    align-items: center;
  }

  &__title {
    font-size: 24px;
    font-weight: 600;
    color: #333;
    margin: 0;
  }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;

  &__icons {
    display: flex;
    gap: 20px;
  }

  &__details {
  }

  &__name {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin-bottom: 2px;
  }

  &__role {
    font-size: 12px;
    color: #666;
  }
}

.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: #e0e0e0;
  }
}
</style>
