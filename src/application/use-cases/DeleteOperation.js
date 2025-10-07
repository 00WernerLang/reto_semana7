import { OperationRepository } from '../../domain/operations/repositories/OperationRepository.js';

export class DeleteOperation {
    constructor() {
        this.repository = new OperationRepository();
    }

    execute(id) {
        return this.repository.delete(id);
    }
}
