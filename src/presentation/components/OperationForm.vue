<script setup>
import { ref } from 'vue';
import { CreateOperation } from '../../application/use-cases/CreateOperation.js';

const emit = defineEmits(['operation-created']);

const formData = ref({
  title: '',
  type: '',
  date: ''
});

const error = ref('');

const createOperationUseCase = new CreateOperation();

const handleSubmit = () => {
  try {
    error.value = '';
    const operation = createOperationUseCase.execute(formData.value);

    emit('operation-created', operation);

    // Reset form
    formData.value = {
      title: '',
      type: '',
      date: ''
    };
  } catch (err) {
    error.value = err.message;
  }
};
</script>

<template>
  <div class="operation-form">
    <h2>Create Mining Operation</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Operation Title:</label>
        <input
            id="title"
            v-model="formData.title"
            type="text"
            placeholder="Enter operation title"
            required
        />
      </div>

      <div class="form-group">
        <label for="type">Operation Type:</label>
        <select id="type" v-model="formData.type" required>
          <option value="">Select type</option>
          <option value="Extraction">Extraction</option>
          <option value="Drilling">Drilling</option>
          <option value="Blasting">Blasting</option>
          <option value="Transportation">Transportation</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      <div class="form-group">
        <label for="date">Operation Date:</label>
        <input
            id="date"
            v-model="formData.date"
            type="date"
            required
        />
      </div>

      <button type="submit" class="btn-create">Create Operation</button>

      <div v-if="error" class="error-message">{{ error }}</div>
    </form>
  </div>
</template>

<style scoped>
.operation-form {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.operation-form h2 {
  margin-top: 0;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #555;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.btn-create {
  background: #4CAF50;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  width: 100%;
}

.btn-create:hover {
  background: #45a049;
}

.error-message {
  margin-top: 10px;
  padding: 10px;
  background: #f44336;
  color: white;
  border-radius: 4px;
}
</style>