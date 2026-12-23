import fs from 'fs';
import path from 'path';

export const WIF_KEYS = [
  'workloadIdentityProjectNumber',
  'workloadIdentityPoolId',
  'workloadIdentityProviderId',
  'workloadIdentityTargetServiceAccount',
];
const AUTH_KEYS = ['authMethod', 'credentials', ...WIF_KEYS];

type Prerequisite = { name: string; selectedValue: unknown };
export type AuthField = {
  value: string;
  required?: boolean;
  secret?: boolean;
  defaultOption?: unknown;
  preRequisites?: unknown;
  preRequisiteField?: Prerequisite[];
};

const destinationFile = (destination: string, file: string) =>
  JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, '../src/configurations/destinations', destination, file),
      'utf8',
    ),
  );

/** Returns a destination's authentication fields by config key. */
export const readAuthFields = (destination: string): Record<string, AuthField> => {
  const fields: AuthField[] = destinationFile(destination, 'ui-config.json').uiConfig.flatMap(
    (group: { fields?: AuthField[] }) => group.fields ?? [],
  );
  return Object.fromEntries(
    fields.filter((field) => AUTH_KEYS.includes(field.value)).map((field) => [field.value, field]),
  );
};

/** Lists the authentication fields the dashboard shows for a config, from preRequisiteField. */
export const visibleAuthFields = (
  fields: Record<string, AuthField>,
  config: Record<string, unknown>,
) =>
  AUTH_KEYS.filter((key) =>
    (fields[key].preRequisiteField ?? []).every(
      ({ name, selectedValue }) => config[name] === selectedValue,
    ),
  );

/**
 * Asserts the authentication method selects between the key and the WIF fields, behind `gate`.
 * preRequisiteField (not preRequisites) is what makes the schema generator emit the conditions.
 */
export const expectAuthMethodFields = (
  fields: Record<string, AuthField>,
  gate: Prerequisite[] = [],
) => {
  expect(fields.authMethod.defaultOption).toEqual({
    name: 'Service Account Key',
    value: 'serviceAccountKey',
  });
  expect(fields.authMethod.preRequisiteField ?? []).toEqual(gate);
  expect(fields.credentials.preRequisiteField).toEqual([
    ...gate,
    { name: 'authMethod', selectedValue: 'serviceAccountKey' },
  ]);
  WIF_KEYS.forEach((key) => {
    expect(fields[key].preRequisiteField).toEqual([
      ...gate,
      { name: 'authMethod', selectedValue: 'workloadIdentityFederation' },
    ]);
  });
  AUTH_KEYS.forEach((key) => expect(fields[key].preRequisites).toBeUndefined());
};

/** Asserts the data plane receives the authentication method and every WIF field. */
export const expectAuthKeysSaved = (destination: string) => {
  const { defaultConfig } = destinationFile(destination, 'db-config.json').config.destConfig;
  expect(defaultConfig).toEqual(expect.arrayContaining(AUTH_KEYS));
};
