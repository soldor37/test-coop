<script setup lang="ts">
import { computed } from 'vue'
import { uuid } from '@/helpers/uuidv4'
interface Props {
  type?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  errorMessage?: string
}

interface Emits {
  (e: 'blur'): void
  (e: 'focus'): void
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  modelValue: '',
  disabled: false,
  readonly: false,
  required: false,
})

const emit = defineEmits<Emits>()
const modelValue = defineModel<string | number | null>('modelValue')
const inputId = uuid()

const hasError = computed(() => {
  return Boolean(props.errorMessage)
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value: string | number | null = target.value

  if (props.type === 'number') {
    value = value === '' ? null : Number(value)
  }

  modelValue.value = value
}

const handleBlur = () => {
  emit('blur')
}

const handleFocus = () => {
  emit('focus')
}
</script>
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
          'base-input__field--readonly': readonly,
        },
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
<style lang="scss" scoped>
.base-input {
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
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
    background: var(--background-white);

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
      background: var(--background-lighter);
      cursor: default;
    }

    &::placeholder {
      color: var(--text-secondary);
    }
  }

  &__error {
    font-size: 14px;
    color: var(--error-color);
    margin-top: 4px;
  }
}
</style>
