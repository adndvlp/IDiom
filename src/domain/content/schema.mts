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
    const details = validate.errors?.map((error) => {
      const {keyword, params} = error;
      if (keyword === 'additionalProperties') return {...error, message: `campo desconocido '${params.additionalProperty}'`};
      if (keyword === 'required') return {...error, message: `falta el campo '${params.missingProperty}'`};
      if (keyword === 'enum') return {...error, message: `admite ${params.allowedValues.join(', ')}`};
      return error;
    });
    throw new ContentError('schema', location, ajv.errorsText(details, {dataVar: location}));
  }
}
