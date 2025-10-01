import { uuid } from '@/helpers/uuidv4';
import { ref, computed, onMounted, onUnmounted, toValue, type MaybeRefOrGetter } from 'vue';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface UseSelectLogicOptions {
  multiple?: boolean;
  disabled?: boolean;
  errorMessage?: string;
  options: SelectOption[];
  modelValue: MaybeRefOrGetter<string | number | string[] | null>;
  onUpdateModelValue: (value: string | number | string[] | null) => void;
  onBlur?: () => void;
  onFocus?: () => void;
}

export function useSelectLogic(options: UseSelectLogicOptions) {
  const {
    multiple = false,
    disabled = false,
    errorMessage,
    options: selectOptions,
    modelValue,
    onUpdateModelValue,
    onBlur,
    onFocus
  } = options;

  const isOpen = ref(false);
  const selectId = uuid();

  const hasError = computed(() => {
    return Boolean(errorMessage);
  });

  const selectedOption = computed(() => {
    if (multiple) return null;
    const value = toValue(modelValue);
    return selectOptions.find(option => option.value === value) || null;
  });

  const selectedOptions = computed(() => {
    if (!multiple) return [];
    const value = toValue(modelValue);
    if (!Array.isArray(value)) return [];
    return selectOptions.filter(option => value.includes(String(option.value)));
  });

  const handleSingleChange = (event: Event) => {
    if (multiple) return;
    const target = event.target as HTMLSelectElement;
    onUpdateModelValue(target.value);
  };


  const isSelected = (value: string | number): boolean => {
    if (!multiple) return false;
    const currentValue = toValue(modelValue);
    return Array.isArray(currentValue) && currentValue.includes(String(value));
  };

  const toggleOption = (value: string | number) => {
    if (!multiple) return;
    const currentValue = toValue(modelValue);
    if (!Array.isArray(currentValue)) return;

    const stringValue = String(value);
    const newValue = [...currentValue];
    const index = newValue.indexOf(stringValue);

    if (index > -1) {
      newValue.splice(index, 1);
    } else {
      newValue.push(stringValue);
    }

    onUpdateModelValue(newValue);
  };

  const removeOption = (value: string | number) => {
    if (!multiple) return;
    const currentValue = toValue(modelValue);
    if (!Array.isArray(currentValue)) return;

    const stringValue = String(value);
    const newValue = currentValue.filter(v => v !== stringValue);
    onUpdateModelValue(newValue);
  };

  const toggleDropdown = () => {
    if (!disabled && multiple) {
      isOpen.value = !isOpen.value;
    }
  };

  const closeDropdown = (event: Event) => {
    if (!multiple) return;

    const target = event.target as Element;
    if (!target.closest('.base-multiselect__wrapper')) {
      isOpen.value = false;
    }
  };

  const handleBlur = () => {
    if (onBlur) onBlur();
  };

  const handleFocus = () => {
    if (onFocus) onFocus();
  };

  if (multiple) {
    onMounted(() => {
      document.addEventListener('click', closeDropdown);
    });

    onUnmounted(() => {
      document.removeEventListener('click', closeDropdown);
    });
  }

  return {
    isOpen,
    selectId,

    hasError,
    selectedOption,
    selectedOptions,

    handleSingleChange,

    isSelected,
    toggleOption,
    removeOption,
    toggleDropdown,

    handleBlur,
    handleFocus
  };
}
