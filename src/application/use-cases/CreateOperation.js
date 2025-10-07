import { Operation } from '../../domain/operations/entities/Operation.js';
import { OperationRepository } from '../../domain/operations/repositories/OperationRepository.js';

export class CreateOperation {
    constructor() {
        this.repository = new OperationRepository();
    }

    execute(operationData) {
        const operation = new Operation(operationData);
        operation.validate();
        return this.repository.save(operation);
    }
}
