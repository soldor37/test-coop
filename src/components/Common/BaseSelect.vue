<script setup lang="ts">
import { useSelectLogic, type SelectOption } from '@/composables/useBaseSelect'

interface Props {
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  errorMessage?: string
  options: SelectOption[]
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false,
})

const modelValue = defineModel<string | number | null>('modelValue')

const { selectId, hasError, handleSingleChange, handleBlur, handleFocus } = useSelectLogic({
  multiple: false,
  disabled: props.disabled,
  errorMessage: props.errorMessage,
  options: props.options,
  modelValue: () => modelValue.value || null,
  onUpdateModelValue: (value) => (modelValue.value = value as string | number | null),
})
</script>
<template>
  <div class="base-select">
    <label v-if="label" :for="selectId" class="base-select__label">
      {{ label }}
      <span v-if="required" class="base-select__required">*</span>
    </label>
    <div class="base-select__wrapper">
      <select
        :id="selectId"
        :value="modelValue"
        :disabled="disabled"
        :class="[
          'base-select__field',
          {
            'base-select__field--error': hasError,
            'base-select__field--disabled': disabled,
          },
        ]"
        @change="handleSingleChange"
        @blur="handleBlur"
        @focus="handleFocus"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <div class="base-select__icon">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path
            d="M1 1L6 6L11 1"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
    <div v-if="hasError" class="base-select__error">
      {{ errorMessage }}
    </div>
  </div>
</template>
<style lang="scss" scoped>
.base-select {
  margin-bottom: 16px;

  &__label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  &__required {
    color: var(--error-color);
  }

  &__wrapper {
    position: relative;
  }

  &__field {
    width: 100%;
    padding: 12px 40px 12px 16px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    font-size: 16px;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
    background: var(--background-white);
    appearance: none;
    cursor: pointer;

    &:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px var(--shadow-focus);
    }

    &--error {
      border-color: var(--error-color);

      &:focus {
        border-color: var(--error-color);
        box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
      }
    }

    &--disabled {
      background: var(--background-light);
      cursor: not-allowed;
      color: var(--text-secondary);
    }
  }

  &__icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--text-secondary);
  }

  &__error {
    font-size: 14px;
    color: var(--error-color);
    margin-top: 4px;
  }
}
</style>
