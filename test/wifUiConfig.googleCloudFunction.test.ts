import {
  WIF_KEYS,
  expectAuthKeysSaved,
  expectAuthMethodFields,
  readAuthFields,
  visibleAuthFields,
} from './wifUiConfig';

describe('Google Cloud Function authentication method UI config', () => {
  const fields = readAuthFields('google_cloud_function');

  it('shows the WIF fields only for authenticated functions, with impersonation required', () => {
    expectAuthMethodFields(fields, [{ name: 'requireAuthentication', selectedValue: true }]);
    // Cloud Run functions accept only ID tokens, which federated identities can't mint.
    WIF_KEYS.forEach((key) => expect(fields[key].required).toBe(true));
    expect(
      visibleAuthFields(fields, {
        requireAuthentication: false,
        authMethod: 'workloadIdentityFederation',
      }),
    ).toEqual([]);
    expect(
      visibleAuthFields(fields, { requireAuthentication: true, authMethod: 'serviceAccountKey' }),
    ).toEqual(['authMethod', 'credentials']);
    expect(
      visibleAuthFields(fields, {
        requireAuthentication: true,
        authMethod: 'workloadIdentityFederation',
      }),
    ).toEqual(['authMethod', ...WIF_KEYS]);
  });

  it('sends the authentication method and WIF fields to the data plane', () => {
    expectAuthKeysSaved('google_cloud_function');
  });
});
