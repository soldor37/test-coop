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

const FEATURE_TAG_CLASSES = {
  Аванс: 'tag--green',
  Дизайн: 'tag--gray',
  B2B: 'tag--gray',
} as const

const getTagClass = (feature: string): string => {
  return FEATURE_TAG_CLASSES[feature as keyof typeof FEATURE_TAG_CLASSES] || 'tag--gray'
}
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.scss';
.order-features {
  &__text {
    font-size: 16px;
    color: $text-secondary;
    margin: 0 0 12px 0;
  }

  &__tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  &__empty {
    font-size: 16px;
    color: $text-muted;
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
    background: $background-success;
    color: $success-color;
  }

  &--gray {
    background: $background-light;
    color: $text-secondary;
  }
}
</style>
