<script setup lang="ts">
import { ref } from 'vue';

const newTask = ref('');
const error = ref('');

const emit = defineEmits<{
  addTask: [newTask: string];   // ✅ FIXED
}>();

function formSubmitted() {
    if (newTask.value.trim()){
        emit("addTask", newTask.value);
        newTask.value='';
    }
    else{
        error.value="Task value cannot be empty";
    }
}
</script>

<template>
  <form @submit.prevent="formSubmitted">
    <label>
      New Task:
      <input v-model="newTask" type="text"   :aria-invalid="!!error" @input="error=''" />
      
    </label>
    <small id="invalid-helper" v-if="error">
      {{error}}
    </small>
    <div class="button-container">
      <button>Add</button>
    </div>
  </form>
</template>
