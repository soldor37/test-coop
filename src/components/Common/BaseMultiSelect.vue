<template>
  <div class="base-multiselect">
    <label v-if="label" class="base-multiselect__label">
      {{ label }}
      <span v-if="required" class="base-multiselect__required">*</span>
    </label>

    <div
      :class="[
        'base-multiselect__wrapper',
        {
          'base-multiselect__wrapper--open': isOpen,
          'base-multiselect__wrapper--error': hasError,
          'base-multiselect__wrapper--disabled': disabled
        }
      ]"
    >
      <div
        class="base-multiselect__control"
        @click="toggleDropdown"
      >
        <div class="base-multiselect__value">
          <div v-if="selectedOptions.length === 0" class="base-multiselect__placeholder">
            {{ placeholder }}
          </div>
          <div v-else class="base-multiselect__tags">
            <span
              v-for="option in selectedOptions"
              :key="option.value"
              class="base-multiselect__tag"
            >
              {{ option.label }}
              <button
                type="button"
                class="base-multiselect__tag-remove"
                @click.stop="removeOption(option.value)"
              >
                ×
              </button>
            </span>
          </div>
        </div>
        <div class="base-multiselect__arrow">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <div v-if="isOpen" class="base-multiselect__dropdown">
        <div
          v-for="option in options"
          :key="option.value"
          :class="[
            'base-multiselect__option',
            {
              'base-multiselect__option--selected': isSelected(option.value)
            }
          ]"
          @click="toggleOption(option.value)"
        >
          <div class="base-multiselect__checkbox">
            <svg v-if="isSelected(option.value)" width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 5L4 8L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          {{ option.label }}
        </div>
      </div>
    </div>

    <div v-if="hasError" class="base-multiselect__error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

interface Option {
  value: string;
  label: string;
}

interface Props {
  modelValue: string[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  errorMessage?: string;
  options: Option[];
}

interface Emits {
  (e: 'update:modelValue', value: string[]): void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => [],
  disabled: false,
  required: false,
  placeholder: 'Выберите опции...'
});

const emit = defineEmits<Emits>();

const isOpen = ref(false);

const hasError = computed(() => {
  return Boolean(props.errorMessage);
});

const selectedOptions = computed(() => {
  return props.options.filter(option => props.modelValue.includes(option.value));
});

const isSelected = (value: string): boolean => {
  return props.modelValue.includes(value);
};

const toggleDropdown = () => {
  if (!props.disabled) {
    isOpen.value = !isOpen.value;
  }
};

const toggleOption = (value: string) => {
  const newValue = [...props.modelValue];
  const index = newValue.indexOf(value);

  if (index > -1) {
    newValue.splice(index, 1);
  } else {
    newValue.push(value);
  }

  emit('update:modelValue', newValue);
};

const removeOption = (value: string) => {
  const newValue = props.modelValue.filter(v => v !== value);
  emit('update:modelValue', newValue);
};

const closeDropdown = (event: Event) => {
  const target = event.target as Element;
  if (!target.closest('.base-multiselect__wrapper')) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown);
});
</script>

<style lang="scss" scoped>
.base-multiselect {
  position: relative;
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

    &--disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  &__control {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 8px 40px 8px 12px;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    background: white;
    cursor: pointer;
    transition: border-color 0.2s, box-shadow 0.2s;

    .base-multiselect__wrapper--open & {
      border-color: #1976d2;
      box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
    }

    .base-multiselect__wrapper--error & {
      border-color: #e53e3e;

      &:focus {
        box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
      }
    }

    .base-multiselect__wrapper--disabled & {
      background: #f5f5f5;
      cursor: not-allowed;
    }
  }

  &__value {
    flex: 1;
    min-height: 24px;
  }

  &__placeholder {
    color: #999;
    font-size: 16px;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  &__tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    background: #f0f0f0;
    border-radius: 4px;
    font-size: 14px;
    color: #333;
  }

  &__tag-remove {
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    padding: 0;
    margin: 0;

    &:hover {
      color: #e53e3e;
    }
  }

  &__arrow {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: #666;
    transition: transform 0.2s;

    .base-multiselect__wrapper--open & {
      transform: translateY(-50%) rotate(180deg);
    }
  }

  &__dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    max-height: 200px;
    overflow-y: auto;
  }

  &__option {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background: #f5f5f5;
    }

    &--selected {
      background: #e3f2fd;
      color: #1976d2;

      &:hover {
        background: #bbdefb;
      }
    }
  }

  &__checkbox {
    width: 16px;
    height: 16px;
    border: 2px solid #e0e0e0;
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;

    .base-multiselect__option--selected & {
      background: #1976d2;
      border-color: #1976d2;
      color: white;
    }

    svg {
      width: 12px;
      height: 10px;
    }
  }

  &__error {
    font-size: 14px;
    color: #e53e3e;
    margin-top: 4px;
  }
}
</style>
