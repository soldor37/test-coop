<template>
  <div class="order-features">
    <div class="order-features__tags">
      <span v-for="feature in features" :key="feature" :class="['tag', getTagClass(feature)]">
        {{ feature }}
      </span>
    </div>
    <p v-if="features.length === 0" class="order-features__empty">Особенности не выбраны</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  features: string[]
}

defineProps<Props>()

const getTagClass = (feature: string): string => {
  switch (feature) {
    case 'Аванс':
      return 'tag--green'
    case 'Дизайн':
      return 'tag--gray'
    case 'B2B':
      return 'tag--gray'
    default:
      return 'tag--gray'
  }
}
</script>

<style lang="scss" scoped>
.order-features {
  &__text {
    font-size: 16px;
    color: #666;
    margin: 0 0 12px 0;
  }

  &__tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  &__empty {
    font-size: 16px;
    color: #999;
    font-style: italic;
    margin: 0;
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
</style>
