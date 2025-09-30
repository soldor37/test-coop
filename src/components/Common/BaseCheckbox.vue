<template>
  <div class="base-checkbox">
    <label :for="checkboxId" class="base-checkbox__label">
      <input
        :id="checkboxId"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        class="base-checkbox__input"
        @change="handleChange"
      />
      <span class="base-checkbox__checkmark"></span>
      <span class="base-checkbox__text">{{ label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean;
  label: string;
  disabled?: boolean;
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void;
}

withDefaults(defineProps<Props>(), {
  disabled: false
});

const emit = defineEmits<Emits>();

const checkboxId = `checkbox-${Math.random().toString(36).substr(2, 9)}`;

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
};
</script>

<style lang="scss" scoped>
.base-checkbox {
  margin-bottom: 16px;

  &__label {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 16px;
    color: #333;
    user-select: none;
  }

  &__input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;

    &:checked + .base-checkbox__checkmark {
      background-color: #1976d2;
      border-color: #1976d2;

      &::after {
        display: block;
      }
    }

    &:focus + .base-checkbox__checkmark {
      box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
    }

    &:disabled + .base-checkbox__checkmark {
      background-color: #f5f5f5;
      border-color: #e0e0e0;
      cursor: not-allowed;
    }

    &:disabled ~ .base-checkbox__text {
      color: #999;
      cursor: not-allowed;
    }
  }

  &__checkmark {
    position: relative;
    width: 20px;
    height: 20px;
    border: 2px solid #e0e0e0;
    border-radius: 4px;
    background-color: white;
    margin-right: 12px;
    transition: all 0.2s;
    flex-shrink: 0;

    &::after {
      content: '';
      position: absolute;
      display: none;
      left: 6px;
      top: 2px;
      width: 6px;
      height: 10px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }
  }

  &__text {
    flex: 1;
  }
}
</style>
