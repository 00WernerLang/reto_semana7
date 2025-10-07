<script setup>
import { ref, onMounted } from 'vue';
import OperationForm from '@/presentation/components/OperationForm.vue';
import OperationList from '@/presentation/components/OperationList.vue';
import { GetAllOperations } from '@/application/use-cases/GetAllOperations.js';
import { DeleteOperation } from '@/application/use-cases/DeleteOperation.js';

const operations = ref([]);

const getAllOperationsUseCase = new GetAllOperations();
const deleteOperationUseCase = new DeleteOperation();

const loadOperations = () => {
  operations.value = getAllOperationsUseCase.execute();
};

const handleDeleteOperation = (id) => {
  deleteOperationUseCase.execute(id);
  loadOperations();
};

onMounted(() => {
  loadOperations();
});
</script>

<template>
  <div id="app">
    <header>
      <h1>⛏️ Ming Company - Mining Operations Management</h1>
      <p class="subtitle">Offline Operations Management System</p>
    </header>

    <main class="container">
      <OperationForm @operation-created="loadOperations" />
      <OperationList :operations="operations" @delete="handleDeleteOperation" />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

#app {
  max-width: 900px;
  margin: 0 auto;
}

header {
  text-align: center;
  color: white;
  padding: 30px 0;
}

header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.subtitle {
  font-size: 1.1em;
  opacity: 0.9;
}

.container {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
</style>
