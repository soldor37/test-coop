<template>
  <div class="default-layout">
    <main class="default-layout__main">
      <div class="default-layout__content">
        <AppHeader />
        <div class="default-layout__content-container">
          <slot />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/Common/AppHeader.vue'
</script>

<style lang="scss" scoped>
.default-layout {
  min-height: 100vh;

  &__main {
    padding: 0;
    min-height: calc(100vh - 80px);
  }

  &__content {
    max-width: 1280px;
    margin: 0 auto;
  }

  &__content-container {
    padding-top: 20px;
  }
}
</style>
