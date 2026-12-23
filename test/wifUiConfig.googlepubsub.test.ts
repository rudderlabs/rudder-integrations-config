import {
  WIF_KEYS,
  expectAuthKeysSaved,
  expectAuthMethodFields,
  readAuthFields,
  visibleAuthFields,
} from './wifUiConfig';

describe('Google Cloud Pub/Sub authentication method UI config', () => {
  const fields = readAuthFields('googlepubsub');

  it('shows the key or the WIF fields based on the authentication method alone', () => {
    expectAuthMethodFields(fields);
    expect(fields.credentials).toMatchObject({ required: true, secret: true });
    expect(JSON.stringify(fields)).not.toContain('AMP_enable-googlepubsub');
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
    expectAuthKeysSaved('googlepubsub');
  });
});
