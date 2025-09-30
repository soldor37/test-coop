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
            'base-select__field--disabled': disabled
          }
        ]"
        @change="handleChange"
        @blur="handleBlur"
        @focus="handleFocus"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
      <div class="base-select__icon">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>
    <div v-if="hasError" class="base-select__error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
interface Option {
  value: string | number;
  label: string;
}

interface Props {
  modelValue?: string | number | null;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  errorMessage?: string;
  options: Option[];
}

interface Emits {
  (e: 'update:modelValue', value: string | number | null): void;
  (e: 'blur'): void;
  (e: 'focus'): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  required: false
});

const emit = defineEmits<Emits>();

const selectId = `select-${Math.random().toString(36).substr(2, 9)}`;

const hasError = computed(() => {
  return Boolean(props.errorMessage);
});

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
};

const handleBlur = () => {
  emit('blur');
};

const handleFocus = () => {
  emit('focus');
};
</script>

<style lang="scss" scoped>
.base-select {
  margin-bottom: 16px;

  &__label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin-bottom: 8px;
  }

  &__required {
    color: #e53e3e;
  }

  &__wrapper {
    position: relative;
  }

  &__field {
    width: 100%;
    padding: 12px 40px 12px 16px;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    font-size: 16px;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: white;
    appearance: none;
    cursor: pointer;

    &:focus {
      outline: none;
      border-color: #1976d2;
      box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
    }

    &--error {
      border-color: #e53e3e;

      &:focus {
        border-color: #e53e3e;
        box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
      }
    }

    &--disabled {
      background: #f5f5f5;
      cursor: not-allowed;
      color: #999;
    }
  }

  &__icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: #666;
  }

  &__error {
    font-size: 14px;
    color: #e53e3e;
    margin-top: 4px;
  }
}
</style>
