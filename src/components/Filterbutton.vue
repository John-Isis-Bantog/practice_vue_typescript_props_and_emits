<script lang="ts" setup>
    import type{ filter } from '@/Types';
    const props = defineProps<{
    filter:filter
}>();
const emits = defineEmits<{
    setFilter:[filter:filter]
}>();
</script>
<template>
        <button @click="emits('setFilter', props.filter)">{{props.filter}}</button>
</template>