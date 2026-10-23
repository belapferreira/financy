import { AppError } from './app-errors.js';

export class ResourceNotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found.`, 'RESOURCE_NOT_FOUND');
  }
}
