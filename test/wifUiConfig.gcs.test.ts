import {
  WIF_KEYS,
  expectAuthKeysSaved,
  expectAuthMethodFields,
  readAuthFields,
  visibleAuthFields,
} from './wifUiConfig';

describe.each([
  // GCS allows an empty key, as before WIF: the data plane then uses its default credentials.
  ['gcs', false],
  ['gcs_datalake', true],
])('%s authentication method UI config', (destination, credentialsRequired) => {
  const fields = readAuthFields(destination);

  it('shows the key or the WIF fields based on the authentication method alone', () => {
    expectAuthMethodFields(fields);
    expect(fields.credentials.required).toBe(credentialsRequired);
    expect(fields.workloadIdentityTargetServiceAccount.required).toBe(false);
    expect(visibleAuthFields(fields, { authMethod: 'serviceAccountKey' })).toEqual([
      'authMethod',
      'credentials',
    ]);
    expect(visibleAuthFields(fields, { authMethod: 'workloadIdentityFederation' })).toEqual([
      'authMethod',
      ...WIF_KEYS,
    ]);
  });

  it('sends the authentication method and WIF fields to the data plane', () => {
    expectAuthKeysSaved(destination);
  });
});
