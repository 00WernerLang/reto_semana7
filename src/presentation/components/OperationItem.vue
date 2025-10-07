<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  operation: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['delete']);

const handleDelete = () => {
  if (confirm(`Are you sure you want to delete "${props.operation.title}"?`)) {
    emit('delete', props.operation.id);
  }
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
</script>

<template>
  <div class="operation-item">
    <div class="operation-info">
      <h3>{{ operation.title }}</h3>
      <div class="operation-details">
        <span class="badge">{{ operation.type }}</span>
        <span class="date">{{ formatDate(operation.date) }}</span>
      </div>
    </div>
    <button @click="handleDelete" class="btn-delete">Delete</button>
  </div>
</template>

<style scoped>
.operation-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 10px;
  transition: box-shadow 0.3s;
}

.operation-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.operation-info h3 {
  margin: 0 0 8px 0;
  color: #333;
  font-size: 18px;
}

.operation-details {
  display: flex;
  gap: 15px;
  align-items: center;
}

.badge {
  padding: 4px 12px;
  background: #2196F3;
  color: white;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.date {
  color: #666;
  font-size: 14px;
}

.btn-delete {
  background: #f44336;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-delete:hover {
  background: #d32f2f;
}
</style>