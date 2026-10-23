import { AppError } from './app-errors.js';

export class InvalidCredentialsError extends AppError {
  constructor() {
    super('Invalid credentials.', 'INVALID_CREDENTIALS');
  }
}
