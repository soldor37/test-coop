<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const layoutName = computed(() => {
  return (route.meta?.layout as string) || 'DefaultLayout'
})

const layoutComponent = computed(() => {
  return defineAsyncComponent(() => import(`@/layouts/${layoutName.value}.vue`))
})
</script>

<template>
  <component :is="layoutComponent">
    <slot />
  </component>
</template>
