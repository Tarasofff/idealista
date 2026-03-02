import helpers from '../helpers';

export class ApiValidationError extends Error {
  constructor(message: any) {
    super(helpers.textPrettify(message));
  }
}
