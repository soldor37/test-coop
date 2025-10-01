<script setup lang="ts">
import { uuid } from '@/helpers/uuidv4'
import { computed } from 'vue'
interface Props {
  label?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  errorMessage?: string
  rows?: number
  maxLength?: number
}

interface Emits {
  (e: 'blur'): void
  (e: 'focus'): void
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  readonly: false,
  required: false,
  rows: 4,
})

const emit = defineEmits<Emits>()
const modelValue = defineModel<string>('modelValue')
const textareaId = uuid()

const hasError = computed(() => {
  return Boolean(props.errorMessage)
})

const characterCount = computed(() => {
  return modelValue.value?.length || 0
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  modelValue.value = target.value
}

const handleBlur = () => {
  emit('blur')
}

const handleFocus = () => {
  emit('focus')
}
</script>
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
          'base-textarea__field--readonly': readonly,
        },
      ]"
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    ></textarea>
    <div v-if="maxLength" class="base-textarea__counter">{{ characterCount }}/{{ maxLength }}</div>
    <div v-if="hasError" class="base-textarea__error">
      {{ errorMessage }}
    </div>
  </div>
</template>
<style lang="scss" scoped>
.base-textarea {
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

  &__field {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    font-size: 16px;
    font-family: inherit;
    line-height: 1.5;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
    background: var(--background-white);
    resize: vertical;
    min-height: 80px;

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

    &--readonly {
      background: var(--background-light) er;
      cursor: default;
    }

    &::placeholder {
      color: var(--text-secondary);
    }
  }

  &__counter {
    font-size: 12px;
    color: var(--text-secondary);
    text-align: right;
    margin-top: 4px;
  }

  &__error {
    font-size: 14px;
    color: var(--error-color);
    margin-top: 4px;
  }
}
</style>
