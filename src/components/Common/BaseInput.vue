<template>
  <div class="base-input">
    <label v-if="label" :for="inputId" class="base-input__label">
      {{ label }}
      <span v-if="required" class="base-input__required">*</span>
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :class="[
        'base-input__field',
        {
          'base-input__field--error': hasError,
          'base-input__field--disabled': disabled,
          'base-input__field--readonly': readonly
        }
      ]"
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    />
    <div v-if="hasError" class="base-input__error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
interface Props {
  modelValue?: string | number | null;
  type?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  errorMessage?: string;
}

interface Emits {
  (e: 'update:modelValue', value: string | number | null): void;
  (e: 'blur'): void;
  (e: 'focus'): void;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  modelValue: '',
  disabled: false,
  readonly: false,
  required: false
});

const emit = defineEmits<Emits>();

const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

const hasError = computed(() => {
  return Boolean(props.errorMessage);
});

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  let value: string | number | null = target.value;

  if (props.type === 'number') {
    value = value === '' ? null : Number(value);
  }

  emit('update:modelValue', value);
};

const handleBlur = () => {
  emit('blur');
};

const handleFocus = () => {
  emit('focus');
};
</script>

<style lang="scss" scoped>
.base-input {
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

  &__field {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    font-size: 16px;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: white;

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

    &--readonly {
      background: #fafafa;
      cursor: default;
    }

    &::placeholder {
      color: #999;
    }
  }

  &__error {
    font-size: 14px;
    color: #e53e3e;
    margin-top: 4px;
  }
}
</style>
