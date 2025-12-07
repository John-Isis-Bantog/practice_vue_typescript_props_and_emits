<script setup lang="ts">
  import {computed, ref} from 'vue';
  import Taskform from './components/Taskform.vue';
  import type { filter, Task } from './Types';
  import TaskTable from './components/TaskTable.vue';
  import Filterbutton from './components/Filterbutton.vue';
  const title = ref('Vue + Typescript');
  const filtertask = ref<filter>('all');
  const tasks = ref<Task[]>([]);
  const filteredTask = computed(()=>{
    switch (filtertask.value){
      case "all":
        return tasks.value;
      case "done":
        return tasks.value.filter((task)=>task.done);
      case "todo":
        return tasks.value.filter((task)=>!task.done);
    }
    return tasks.value;
  })
    function addTask(newTask:string){
      tasks.value.push({
        id:crypto.randomUUID(),
        done:false,
        title:newTask,
      })
  }
    function toggleDone (id:string){
      const task = tasks.value.find((task)=> task.id===id)
      if(task){
        task.done = !task.done;
      }
    }

    function deleteTask (id:string){
      const deleteTask = tasks.value.findIndex((task)=> task.id===id)
      if (deleteTask !== -1) {
      tasks.value.splice(deleteTask, 1);
      }
    }
  
  function setFilter(value: filter){
    filtertask.value = value
  }
</script>
<template>
  <main>
    <h1 class="title">{{ title }}</h1>
    <Taskform @add-task="addTask"/>
     <div class="button-group" v-if="tasks.length>0">
      <Filterbutton class="primary" filter="all" @set-filter="setFilter"/>
      <Filterbutton class="success" filter="todo" @set-filter="setFilter"/>
      <Filterbutton class="secondary" filter="done"@set-filter="setFilter" />
    
    </div>
    <TaskTable :tasks="filteredTask" @toggle-done="toggleDone" @delete-task="deleteTask"/>
  </main>
</template>
<style >
  main{
    max-width: 1200px;
    margin: 1rem auto;

  }
  .button-container{
    display: flex;
    justify-content: flex-end;
  }
  .title{
    text-align: center;
  }
  .button-group{
    display: flex;
    justify-content: end;
    gap: 1rem;
    margin-top: 1rem;
  }
  .danger{
    background-color: red;
  }.success{
    background-color: green;
  }.primary{
    background-color: blue;
  }.secondary{
    background-color: gray;
  }
</style>