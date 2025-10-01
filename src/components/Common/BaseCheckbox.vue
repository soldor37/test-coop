<script setup lang="ts">
import { uuid } from '@/helpers/uuidv4'

interface Props {
  label: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})
const modelValue = defineModel<boolean>('modelValue')

const checkboxId = uuid()

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  modelValue.value = target.checked
}
</script>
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

<style lang="scss" scoped>
@import '@/assets/styles/variables.scss';
.base-checkbox {
  margin-bottom: 16px;

  &__label {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 16px;
    color: $text-primary;
    user-select: none;
  }

  &__input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;

    &:checked + .base-checkbox__checkmark {
      background-color: $primary-color;
      border-color: $primary-color;

      &::after {
        display: block;
      }
    }

    &:focus + .base-checkbox__checkmark {
      box-shadow: 0 0 0 3px $shadow-focus;
    }

    &:disabled + .base-checkbox__checkmark {
      background-color: $background-light;
      border-color: $border-color;
      cursor: not-allowed;
    }

    &:disabled ~ .base-checkbox__text {
      color: $text-muted;
      cursor: not-allowed;
    }
  }

  &__checkmark {
    position: relative;
    width: 20px;
    height: 20px;
    border: 2px solid $border-color;
    border-radius: 4px;
    background-color: $background-white;
    margin-right: 12px;
    transition: all 0.2s;
    flex-shrink: 0;

    &::after {
      content: '';
      position: absolute;
      display: none;
      left: 5px;
      top: 0px;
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
