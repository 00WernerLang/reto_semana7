import { LocalStorageAdapter } from '../../../infrastructure/storage/LocalStorageAdapter.js';
import { Operation } from '../entities/Operation.js';

export class OperationRepository {
    constructor() {
        this.storage = new LocalStorageAdapter();
    }

    findAll() {
        const data = this.storage.load();
        return data.map(item => new Operation(item));
    }

    findById(id) {
        const operations = this.findAll();
        return operations.find(op => op.id === id);
    }

    save(operation) {
        const operations = this.findAll();
        const existingIndex = operations.findIndex(op => op.id === operation.id);

        if (existingIndex >= 0) {
            operations[existingIndex] = operation;
        } else {
            operations.push(operation);
        }

        this.storage.save(operations.map(op => op.toJSON()));
        return operation;
    }

    delete(id) {
        const operations = this.findAll();
        const filtered = operations.filter(op => op.id !== id);
        this.storage.save(filtered.map(op => op.toJSON()));
        return true;
    }
}
