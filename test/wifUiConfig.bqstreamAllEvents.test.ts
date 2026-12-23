import {
  WIF_KEYS,
  expectAuthKeysSaved,
  expectAuthMethodFields,
  readAuthFields,
  visibleAuthFields,
} from './wifUiConfig';

describe('BigQuery Stream (All Events) authentication method UI config', () => {
  const fields = readAuthFields('bqstream_all_events');

  it('shows the key or the WIF fields based on the authentication method alone', () => {
    expectAuthMethodFields(fields);
    expect(fields.credentials).toMatchObject({ required: true, secret: true });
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
    expectAuthKeysSaved('bqstream_all_events');
  });
});
