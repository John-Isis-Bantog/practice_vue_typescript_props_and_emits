<script setup lang="ts">
    import type { Task } from '@/Types';
    import {computed} from 'vue';
    const props= defineProps<{
        tasks: Task[]
    }>();
    const doneTasks = computed(()=>props.tasks.filter(task=>task.done).length);
    const emits = defineEmits<{
        toggleDone:[id:string]
        deleteTask:[id:string]
    }>();
</script>

<template>
    <h3 class="completed-tasks">{{doneTasks}}/{{ tasks.length }} Completed Tasks</h3>
    <table class="table ">
        <thead>
            <tr>
                <th scope="col">ID</th>
                <th scope="col">Title</th>
                <th scope="col">Status</th>      
            </tr>
        </thead>
        <tbody>
            <tr v-if="tasks.length === 0">
                <td colspan="3">Please add task/s</td>
            </tr>
          
            <tr v-for="task in tasks" :key="task.id" class="">
                <td>{{ task.id }}</td>
                <td class="remove-button-container">
                    <label for="" class="title-container">
                        <span :class="{ done: task.done }">
                            <input type="checkbox" @input="emits('toggleDone', task.id)" :checked="task.done">{{task.title}}
                        </span>      
                    </label>
                    <div class="remove-button-container">
                        <button class="remove-button" @click="emits('deleteTask',task.id)">Remove</button>
                    </div>
                </td>
                <td>{{ task.done ? 'Completed' : 'Not Completed' }}</td>
            </tr>
           
        </tbody>
      </table>
</template>

<style scoped>
    .completed-tasks{
        text-align: center;
    }
    .done{
        text-decoration: line-through;
    }
    .table{
        table-layout: fixed;
       
    }
    .remove-button-container{
        display: flex;
        justify-content: space-between;
    }
    .title-container{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }.remove-button{
        padding: 10%;
        background: red;
    }
</style>