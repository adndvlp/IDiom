import Ajv from 'ajv';
import schema from '../../../schemas/content-v1.schema.json' with {type: 'json'};

export class ContentError extends Error {
  readonly code: string;

  constructor(code: string, location: string, detail: string) {
    super(`${location}: ${detail}`);
    this.name = 'ContentError';
    this.code = code;
  }
}

const ajv = new Ajv({ownProperties: true, allErrors: true});
ajv.addSchema(schema);

type Definition = keyof typeof schema.$defs;

export function assertSchema<T>(value: unknown, definition: Definition, location: string): asserts value is T {
  const validate = ajv.getSchema<T>(`${schema.$id}#/$defs/${definition}`);
  if (!validate) throw new Error(`Esquema interno ausente: ${definition}`);
  if (!validate(value)) {
    const errors = ajv.errorsText(validate.errors, {dataVar: location});
    throw new ContentError('schema', location, errors);
  }
}
