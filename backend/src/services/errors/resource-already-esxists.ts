import { AppError } from './app-errors.js';

export class ResourceAlreadyExistError extends AppError {
  constructor(resource: string) {
    super(`${resource} already exists.`, 'RESOURCE_ALREADY_EXISTS');
  }
}
