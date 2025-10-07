import { OperationRepository } from '../../domain/operations/repositories/OperationRepository.js';

export class GetAllOperations {
    constructor() {
        this.repository = new OperationRepository();
    }

    execute() {
        return this.repository.findAll();
    }
}
