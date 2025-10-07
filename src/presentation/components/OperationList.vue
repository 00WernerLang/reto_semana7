<script setup>
import { defineProps, defineEmits } from 'vue';
import OperationItem from './OperationItem.vue';

defineProps({
  operations: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['delete']);

const handleDelete = (id) => {
  emit('delete', id);
};
</script>

<template>
  <div class="operation-list">
    <h2>Mining Operations List</h2>
    <div v-if="operations.length === 0" class="empty-state">
      <p>No operations found. Create your first operation above.</p>
    </div>
    <div v-else>
      <OperationItem
          v-for="operation in operations"
          :key="operation.id"
          :operation="operation"
          @delete="handleDelete"
      />
    </div>
  </div>
</template>

<style scoped>
.operation-list h2 {
  margin-bottom: 20px;
  color: #333;
}

.empty-state {
  text-align: center;
  padding: 40px;
  background: #f9f9f9;
  border-radius: 8px;
  color: #666;
}

.empty-state p {
  margin: 0;
  font-size: 16px;
}
</style>