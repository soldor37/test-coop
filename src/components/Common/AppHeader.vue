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
  background: var(--background-white);
  border-bottom: 1px solid var(--border-color);
  padding: 12px 40px;
  position: relative;
  box-shadow: 0px 2px 8px 0px var(--shadow-light);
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
    color: var(--text-primary);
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
    color: var(--text-primary);
    margin-bottom: 2px;
  }

  &__role {
    font-size: 12px;
    color: var(--text-secondary);
  }
}

.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--background-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: var(--border-color);
  }
}
</style>
