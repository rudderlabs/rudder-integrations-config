import {
  WIF_KEYS,
  expectAuthKeysSaved,
  expectAuthMethodFields,
  readAuthFields,
  visibleAuthFields,
} from './wifUiConfig';

describe.each([
  ['postgres', 'bucketProvider', 'GCS'],
  ['snowflake', 'cloudProvider', 'GCP'],
  ['mssql', 'bucketProvider', 'GCS'],
  ['clickhouse', 'bucketProvider', 'GCS'],
  ['deltalake', 'bucketProvider', 'GCS'],
  ['azure_synapse', 'bucketProvider', 'GCS'],
])('%s GCS staging authentication method UI config', (destination, providerKey, gcsValue) => {
  const fields = readAuthFields(destination);
  const gcsStaging = { [providerKey]: gcsValue, useRudderStorage: false };

  it('shows the key or the WIF fields only for GCS staging, by authentication method', () => {
    expectAuthMethodFields(fields, [
      { name: providerKey, selectedValue: gcsValue },
      { name: 'useRudderStorage', selectedValue: false },
    ]);
    expect(fields.workloadIdentityTargetServiceAccount.required).toBe(false);
    expect(visibleAuthFields(fields, { ...gcsStaging, authMethod: 'serviceAccountKey' })).toEqual([
      'authMethod',
      'credentials',
    ]);
    expect(
      visibleAuthFields(fields, { ...gcsStaging, authMethod: 'workloadIdentityFederation' }),
    ).toEqual(['authMethod', ...WIF_KEYS]);
    expect(
      visibleAuthFields(fields, {
        ...gcsStaging,
        useRudderStorage: true,
        authMethod: 'serviceAccountKey',
      }),
    ).toEqual([]);
    expect(visibleAuthFields(fields, { [providerKey]: 'S3', useRudderStorage: false })).toEqual([]);
  });

  it('sends the authentication method and WIF fields to the data plane', () => {
    expectAuthKeysSaved(destination);
  });
});
