<template>
  <div class="base-textarea">
    <label v-if="label" :for="textareaId" class="base-textarea__label">
      {{ label }}
      <span v-if="required" class="base-textarea__required">*</span>
    </label>
    <textarea
      :id="textareaId"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      :maxlength="maxLength"
      :class="[
        'base-textarea__field',
        {
          'base-textarea__field--error': hasError,
          'base-textarea__field--disabled': disabled,
          'base-textarea__field--readonly': readonly
        }
      ]"
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    ></textarea>
    <div v-if="maxLength" class="base-textarea__counter">
      {{ characterCount }}/{{ maxLength }}
    </div>
    <div v-if="hasError" class="base-textarea__error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
interface Props {
  modelValue?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  errorMessage?: string;
  rows?: number;
  maxLength?: number;
}

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
  (e: 'focus'): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  readonly: false,
  required: false,
  rows: 4
});

const emit = defineEmits<Emits>();

const textareaId = `textarea-${Math.random().toString(36).substr(2, 9)}`;

const hasError = computed(() => {
  return Boolean(props.errorMessage);
});

const characterCount = computed(() => {
  return props.modelValue?.length || 0;
});

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement;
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
.base-textarea {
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
    font-family: inherit;
    line-height: 1.5;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: white;
    resize: vertical;
    min-height: 80px;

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

  &__counter {
    font-size: 12px;
    color: #666;
    text-align: right;
    margin-top: 4px;
  }

  &__error {
    font-size: 14px;
    color: #e53e3e;
    margin-top: 4px;
  }
}
</style>
