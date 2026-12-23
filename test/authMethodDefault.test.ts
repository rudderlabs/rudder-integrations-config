import { init, validateConfig } from '../src/validator';

beforeAll(async () => {
  await init();
});

// The validator fills in a missing authMethod with its default, so the result must not change
// between the first save and the next one.
describe('A missing authMethod is validated as its default', () => {
  const cases: Array<{
    name: string;
    intgType: string;
    config: Record<string, unknown>;
    valid: boolean;
  }> = [
    {
      name: 'googlepubsub',
      intgType: 'destinations',
      config: { projectId: 'p', eventToTopicMap: [{ from: '*', to: 't' }] },
      valid: false,
    },
    {
      name: 'googlepubsub',
      intgType: 'destinations',
      config: {
        projectId: 'p',
        eventToTopicMap: [{ from: '*', to: 't' }],
        credentials: '{"type":"service_account"}',
      },
      valid: true,
    },
    {
      name: 'sftp',
      intgType: 'sources',
      config: { host: 'example.com', port: 22, username: 'u' },
      valid: false,
    },
  ];

  it.each(cases)('$name ($intgType) gives the same result on every save', (tc) => {
    const config = JSON.parse(JSON.stringify(tc.config));
    const validate = () => {
      try {
        validateConfig(tc.name, config, tc.intgType);
        return true;
      } catch {
        return false;
      }
    };
    expect(validate()).toBe(tc.valid);
    expect(validate()).toBe(tc.valid);
  });
});
