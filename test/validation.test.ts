/* eslint-disable no-console */
/* eslint-disable max-len */
import fs from 'fs';
import path from 'path';
import Commander from 'commander';
import Ajv, { ValidateFunction } from 'ajv';
import addKeywords from 'ajv-keywords';
import ajvErrors from 'ajv-errors';
import {
  init,
  validateConfig,
  validateSourceDefinitions,
  validateDestinationDefinitions,
  validateAccountDefinitions,
} from '../src';

const command = new Commander.Command();
command
  .allowUnknownOption()
  .option('-d, --destinations <string>', 'Enter destination names separated by comma', 'all')
  .option('-s, --sources <string>', 'Enter source names separated by comma', 'all')
  .parse();

const cmdOpts = command.opts();

function getIntegrationNames(type: string) {
  const dirPath = path.resolve(`src/configurations/${type}`);
  return fs.readdirSync(dirPath).filter((file) => fs.statSync(`${dirPath}/${file}`).isDirectory());
}

function getAccountNames(type: string) {
  const dirPath = path.resolve(`src/configurations/${type}`);
  const integrations = getIntegrationNames(type);
  const accounts: string[] = [];

  integrations.forEach((integration) => {
    const accountsPath = path.join(dirPath, integration, 'accounts');
    if (fs.existsSync(accountsPath) && fs.statSync(accountsPath).isDirectory()) {
      const accountNames = fs.readdirSync(accountsPath);
      accountNames.forEach((account) => {
        const accountDbConfigPath = path.join(accountsPath, account, 'db-config.json');
        if (fs.existsSync(accountDbConfigPath)) {
          accounts.push(`${integration}/${account}`);
        }
      });
    }
  });

  return accounts;
}

const readJson = (file: string) => JSON.parse(fs.readFileSync(path.resolve(file), 'utf-8'));

// Every account definition in the repo, keyed by name, for the includeKeys account rule.
const accountDefinitionsByName = Object.fromEntries(
  ['destinations', 'sources'].flatMap((type) =>
    getAccountNames(type).map((integrationAccount) => {
      const definition = readJson(
        `src/configurations/${type}/${integrationAccount.split('/')[0]}/accounts/${
          integrationAccount.split('/')[1]
        }/db-config.json`,
      );
      return [definition.name, definition];
    }),
  ),
);

function getIntegrationData(name: string, type: string): Record<string, unknown>[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let intgData: any;
  try {
    intgData = JSON.parse(
      fs.readFileSync(path.resolve(__dirname, `./data/validation/${type}/${name}.json`), 'utf-8'),
    );
  } catch (e) {
    // console.error(e);
    // console.error(`Unable to load test data for: "${name}" (${type})`);
  }
  return intgData;
}

function getMinimalDestinationDefinition(hidden?: unknown) {
  return {
    name: 'TEST_DESTINATION',
    displayName: 'Test Destination',
    version: '1.0',
    config: {
      supportedSourceTypes: ['web'],
      destConfig: {
        defaultConfig: ['testConfig'],
      },
    },
    ...(hidden !== undefined && {
      options: {
        hidden,
      },
    }),
  };
}

function getMinimalSourceDefinition(hidden?: unknown) {
  return {
    name: 'test_source',
    displayName: 'Test Source',
    type: 'cloud',
    ...(hidden !== undefined && {
      options: {
        hidden,
      },
    }),
  };
}

function getMinimalAccountDefinition(hidden?: unknown) {
  return {
    name: 'TEST_ACCOUNT',
    type: 'test',
    category: 'destination',
    authenticationType: 'oauth',
    config: {
      optionFields: ['region'],
      refreshOAuthToken: true,
    },
    ...(hidden !== undefined && {
      displayOptions: {
        hidden,
      },
    }),
  };
}

let destList: string[] = [];
if (cmdOpts.destinations !== 'all') {
  destList = cmdOpts.destinations
    .split(',')
    .map((x: string) => x.trim())
    .filter((x: string) => x);
  console.log(`Destinations specified: ${destList}`);
} else {
  destList = getIntegrationNames('destinations');
}
const destTcData: Record<string, Record<string, unknown>[]> = {};
destList.forEach((d) => {
  const intgData = getIntegrationData(d, 'destinations');
  if (intgData) destTcData[d] = intgData;
});

let srcList: string[] = [];
if (cmdOpts.sources !== 'all') {
  srcList = cmdOpts.sources
    .split(',')
    .map((x: string) => x.trim())
    .filter((x: string) => x);
  console.log(`Sources specified: ${srcList}`);
} else {
  srcList = getIntegrationNames('sources');
}
const srcTcData: Record<string, Record<string, unknown>[]> = {};
srcList.forEach((s) => {
  const intgData = getIntegrationData(s, 'sources');
  if (intgData) srcTcData[s] = intgData;
});

function expectValidationError(
  validation: Promise<boolean>,
  expected: string,
  exact = true,
): Promise<void> {
  const matcher = expect(validation).rejects;
  return exact ? matcher.toThrow(new Error(expected)) : matcher.toThrow(expected);
}

async function getSourceDefinitionConfig(srcName: string) {
  const dirPath = path.resolve(`src/configurations/sources/${srcName}`);
  const configPath = `${dirPath}/db-config.json`;
  return import(configPath);
}

async function getAccountDefinitionConfig(
  integrationName: string,
  accountName: string,
  type: string,
) {
  const dirPath = path.resolve(
    `src/configurations/${type}/${integrationName}/accounts/${accountName}`,
  );
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    const accountConfig = await import(path.join(dirPath, 'db-config.json'));
    return accountConfig.default;
  }

  throw new Error(`Account configuration not found for ${integrationName}/${accountName}`);
}

function getAccountDefinitionSchema(integrationName: string, accountName: string, type: string) {
  const schemaPath = path.resolve(
    `src/configurations/${type}/${integrationName}/accounts/${accountName}/schema.json`,
  );
  return JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
}

// Mirrors the ajv configuration config-backend uses when validating an account
// payload against an account definition's schema. Deliberately no `coerceTypes`,
// so a stringified port stays a type error here exactly as it is in production.
function compileAccountSchema(schema: unknown) {
  const ajv = new Ajv({ allErrors: true, useDefaults: true, strict: false });
  return ajv.compile(schema as Record<string, unknown>);
}

// Mirrors config-backend `createAjv` (src/validations/configValidationErrors.ts), which loads
// ajv-errors, so an `errorMessage` asserted here is the text config-backend returns.
function compileAccountSchemaWithErrorMessages(schema: unknown): ValidateFunction {
  const ajv = new Ajv({
    allErrors: true,
    useDefaults: true,
    strict: false,
    strictSchema: false,
    strictRequired: false,
    strictNumbers: true,
    strictTypes: true,
    strictTuples: true,
  });
  addKeywords(ajv, ['uniqueItemProperties']);
  ajvErrors(ajv);
  return ajv.compile(schema as Record<string, unknown>);
}

async function getDestinationDefinitionConfig(destName: string) {
  const dirPath = path.resolve(`src/configurations/destinations/${destName}`);
  const configPath = `${dirPath}/db-config.json`;
  const config = await import(configPath);
  return config.default;
}

function withoutArchiveLifecycleFields(dbConfig: Record<string, unknown>) {
  const definition = { ...dbConfig };
  delete definition.status;
  delete definition.retirementDate;
  delete definition.migrationDocsUrl;
  return definition;
}

const dests = getIntegrationNames('destinations');
const sources = getIntegrationNames('sources');

type VisibilityPrerequisites = {
  fields?: Array<{ configKey: string; value?: unknown; exists?: boolean }>;
  featureFlags?: Array<{ configKey: string; value?: unknown }>;
  prerequisitesCondition?: string;
};

// Mirrors the webapp's preRequisites check for the one flag a test toggles. A flag entry without
// `value` is the flag-off branch; any other flag is treated as off.
const isFieldVisible = (
  field: { preRequisites?: VisibilityPrerequisites },
  {
    featureFlag,
    featureEnabled,
    config,
  }: { featureFlag: string; featureEnabled: boolean | undefined; config: Record<string, unknown> },
) => {
  if (!field.preRequisites) return true;
  const checks = [
    ...(field.preRequisites.fields ?? []).map(({ configKey, value, exists }) =>
      exists === true ? config[configKey] !== undefined : config[configKey] === value,
    ),
    ...(field.preRequisites.featureFlags ?? []).map(({ configKey, value }) => {
      if (configKey !== featureFlag) return false;
      return value === undefined ? !featureEnabled : value === featureEnabled;
    }),
  ];
  return field.preRequisites.prerequisitesCondition === 'or'
    ? checks.some(Boolean)
    : checks.every(Boolean);
};

// Compile the complete configuration registry once for tests that exercise validateConfig.
// This can take longer than Jest's default five-second hook timeout on CI workers.
beforeAll(async () => {
  await init();
}, 30_000);

describe('Core Tests', () => {
  it('If invalid integration name is provide, throw error', () => {
    expect(() => {
      validateConfig('', {}, 'destinations', true);
    }).toThrow('Missing definitionName');
  });

  it('If unknown integration name is provided, throw error', () => {
    const invalidIntg = 'INVALID_INTEGRATION_NAME';
    expect(() => {
      validateConfig(invalidIntg, {}, 'destinations', true);
    }).toThrow(`No validation method found for definition ${invalidIntg}`);
  });

  it('If unknown integration name is provided and throw errors flag is disabled, no error should be thrown', () => {
    const invalidIntg = 'INVALID_INTEGRATION_NAME';
    expect(() => {
      validateConfig(invalidIntg, {}, 'destinations');
    }).not.toThrow();
  });
});

describe('Validation Tests', () => {
  describe('HTTP versioned destination', () => {
    const directory = path.resolve('src/configurations/destinations/http');
    const rootDefinition = JSON.parse(
      fs.readFileSync(path.join(directory, 'db-config.json'), 'utf-8'),
    );
    const rootUi = JSON.parse(fs.readFileSync(path.join(directory, 'ui-config.json'), 'utf-8'));

    it('root v2 uses native dispatch and a closed gate', () => {
      expect(rootDefinition.version).toBe('2.0');
      expect(rootDefinition.config.cdkV2Enabled).toBeUndefined();
      expect(rootDefinition.config.destConfig.defaultConfig).toEqual(
        expect.arrayContaining([
          'requestBodyTemplate',
          'supportedMessageTypes',
          'maxBatchSize',
          'eventOverrides',
        ]),
      );
      expect(rootDefinition.config.destConfig.defaultConfig).not.toContain('propertiesMapping');
      expect(rootDefinition.config.destConfig.defaultConfig).not.toContain('isDefaultMapping');
      expect(rootDefinition.options.hidden.gate.flags).toEqual([
        { name: 'AMP_enable-http-v2-destination', value: false },
      ]);
      // The create flow renders only Initial setup, including supported message types.
      const initialGroups = rootUi.uiConfig.baseTemplate[0].sections[0].groups;
      const { fields } = initialGroups[0];
      const supportedTypes = fields.find(
        (field: { configKey: string }) => field.configKey === 'supportedMessageTypes',
      );
      expect(supportedTypes).toMatchObject({ type: 'multiSelect', required: true });
      expect(supportedTypes.default).toEqual(
        supportedTypes.options.map((option: { value: string }) => option.value),
      );
      expect(supportedTypes.preRequisites).toBeUndefined();
      expect(initialGroups[1].fields).toEqual([{ type: 'httpRequestBuilder' }]);
      expect(initialGroups[2].title).toBe('Event overrides');
      expect(initialGroups[2].fields).toEqual([{ type: 'httpEventOverrides' }]);
      expect(
        rootUi.uiConfig.baseTemplate[1].sections.map((section: { id: string }) => section.id),
      ).toEqual(['consentSettings']);
    });

    it('enforces event override group and event-name boundaries', () => {
      const baseConfig = {
        apiUrl: 'https://api.example.com/v1/events',
        authenticationEnabled: false,
        method: 'POST',
        format: 'JSON',
        requestBodyTemplate: '$$.events',
        maxBatchSize: '50',
        supportedMessageTypes: ['identify', 'track', 'page', 'screen', 'group', 'alias'],
      };
      const group = (index: number) => ({
        name: `Group ${index}`,
        events: [`Event ${index}`],
        queryParams: [],
      });
      const validateGroups = (eventOverrides: Record<string, unknown>[]) =>
        validateConfig('http', { ...baseConfig, eventOverrides }, 'destinations', true);
      expect(() =>
        validateGroups(Array.from({ length: 20 }, (_, index) => group(index))),
      ).not.toThrow();
      expect(() => validateGroups(Array.from({ length: 21 }, (_, index) => group(index)))).toThrow(
        'eventOverrides must NOT have more than 20 items',
      );
      expect(() =>
        validateGroups([
          { ...group(0), events: Array.from({ length: 100 }, (_, index) => `Event ${index}`) },
        ]),
      ).not.toThrow();
      expect(() =>
        validateGroups([
          { ...group(0), events: Array.from({ length: 101 }, (_, index) => `Event ${index}`) },
        ]),
      ).toThrow('eventOverrides.0.events must NOT have more than 100 items');
    });

    it('v1 is archived as supported', () => {
      const v1 = JSON.parse(
        fs.readFileSync(path.join(directory, 'versions/1/db-config.json'), 'utf-8'),
      );
      expect(v1).toMatchObject({ version: '1.0', status: 'supported' });
    });

    it('validates against the current schema when its own major is passed', () => {
      // requestBodyTemplate is required only by the v2 schema.
      expect(() => validateConfig('http', {}, 'destinations', true, 2)).toThrow(
        "must have required property 'requestBodyTemplate'",
      );
      expect(() => validateConfig('http', {}, 'destinations', true, 9)).toThrow(
        'No validation method found for definition http version 9',
      );
    });

    getIntegrationData('http-v1', 'versions').forEach((td: Record<string, unknown>) => {
      it(`v1 - ${td.testTitle}`, () => {
        const validateV1 = () =>
          validateConfig('http', td.config as Record<string, unknown>, 'destinations', true, 1);
        if (td.result === true) {
          expect(validateV1()).toBeUndefined();
        } else {
          expect(validateV1).toThrow(JSON.stringify(td.err));
        }
      });
    });
  });

  describe('Zendesk versioned destination', () => {
    const directory = path.resolve('src/configurations/destinations/zendesk');
    const root = readJson(path.join(directory, 'db-config.json'));
    const archived = readJson(path.join(directory, 'versions/1/db-config.json'));
    const ui = readJson(path.join(directory, 'ui-config.json')).uiConfig;

    it('preserves the supported v1 definition and links only the OAuth account in v2', () => {
      expect(root.version).toBe('2.0');
      expect(root.options.icon).toBe('zendesk');
      expect(root.config.supportedAccountDefinitions.rudderAccountId).toEqual([
        'DESTINATION_ZENDESK_OAUTH',
      ]);
      expect(root.config.destConfig.defaultConfig).toContain('rudderAccountId');
      ['email', 'apiToken', 'domain'].forEach((field) => {
        expect(root.config.destConfig.defaultConfig).not.toContain(field);
      });
      expect(root.config.secretKeys).toContain('apiToken');
      expect(root.config.auth).toBeUndefined();
      expect(archived).toMatchObject({ version: '1.0', status: 'supported' });
      expect(archived.options.icon).toBe('zendesk');
      expect(archived.config.destConfig.defaultConfig).toEqual(
        expect.arrayContaining(['email', 'apiToken', 'domain']),
      );
      expect(ui.baseTemplate[0].sections[0].groups[0].fields).toEqual([
        expect.objectContaining({ type: 'accountManagementInput', configKey: 'rudderAccountId' }),
      ]);
      expect(
        ui.baseTemplate[1].sections.map(
          (section: { id?: string; title: string }) => section.id || section.title,
        ),
      ).toEqual(['Destination settings', 'consentSettings']);
      expect(ui.sdkTemplate.fields).toEqual([]);
      expect(ui.consentSettingsTemplate.fields[0].configKey).toBe('consentManagement');
    });

    it('gates v2 and its OAuth account while leaving v1 visible', () => {
      const account = readJson(path.join(directory, 'accounts/zendesk_oauth/db-config.json'));
      const gate = { flags: [{ name: 'AMP_enable-zendesk-v2-destination', value: false }] };

      expect(root.options.hidden.gate).toEqual(gate);
      expect(account.displayOptions.hidden.gate).toEqual(gate);
      expect(archived.options.hidden).toBeUndefined();
    });

    getIntegrationData('zendesk-v1', 'versions').forEach((td: Record<string, unknown>) => {
      it(`v1 - ${td.testTitle || 'legacy config'}`, () => {
        const validateV1 = () =>
          validateConfig('zendesk', td.config as Record<string, unknown>, 'destinations', true, 1);
        if (td.result === true) {
          expect(validateV1()).toBeUndefined();
        } else {
          expect(validateV1).toThrow(JSON.stringify(td.err));
        }
      });
    });
  });

  // Destination tests
  Object.keys(destTcData).forEach((dest: string, destIdx: number) => {
    describe(`${destIdx + 1}. Destination - ${dest}`, () => {
      destTcData[dest].forEach((td: Record<string, unknown>, tcIdx: number) => {
        it(`TC ${tcIdx + 1}${td.testTitle ? ` - ${td.testTitle}` : ''}`, async () => {
          if (td.result === true) {
            expect(
              validateConfig(dest, td.config as Record<string, unknown>, 'destinations', true),
            ).toBeUndefined();
          } else {
            expect(() => {
              validateConfig(dest, td.config as Record<string, unknown>, 'destinations', true);
            }).toThrow(JSON.stringify(td.err));
          }
        });
      });
    });
  });

  it('Customer.io applies v2 as the default API version when omitted', () => {
    const config: Record<string, unknown> = {
      apiKey: 'dummy-test-value',
      siteID: 'dummy-test-value',
      datacenter: 'US',
      userIdIdentifierType: 'id',
    };

    expect(validateConfig('customerio', config, 'destinations', true)).toBeUndefined();
    expect(config.apiVersion).toBe('v2');
  });

  const warehouseDestinationNames = [
    'azure_datalake',
    'azure_synapse',
    'bq',
    'clickhouse',
    'deltalake',
    'gcs_datalake',
    'maxcompute',
    'microsoft_fabric',
    'mssql',
    'postgres',
    'rs',
    's3_datalake',
    'snowflake',
  ];

  const getWarehouseBaseConfig = (dest: string): Record<string, unknown> => {
    const validCase = getIntegrationData(dest, 'destinations')?.find((td) => td.result === true);
    if (!validCase) {
      throw new Error(`Missing valid test fixture for warehouse destination: ${dest}`);
    }
    return validCase.config as Record<string, unknown>;
  };

  describe('Warehouse sync frequency validation', () => {
    warehouseDestinationNames.forEach((dest) => {
      it(`${dest} accepts 10-minute sync frequency and rejects invalid frequency`, () => {
        const baseConfig = getWarehouseBaseConfig(dest);
        expect(() => {
          validateConfig(dest, { ...baseConfig, syncFrequency: '10' }, 'destinations', true);
        }).not.toThrow();
        expect(() => {
          validateConfig(dest, { ...baseConfig, syncFrequency: '11' }, 'destinations', true);
        }).toThrow();
      });
    });
  });

  describe('Warehouse backward-compatibility flag validation', () => {
    const backwardCompatibilityFlags = ['allowUsersContextTraits', 'underscoreDivideNumbers'];
    // Every destination declaring the flags, not just those with a sync frequency.
    const backwardCompatibilityDestinationNames = [
      ...warehouseDestinationNames.filter(
        (dest) => !['maxcompute', 'microsoft_fabric'].includes(dest),
      ),
      'bqstream_all_events',
      'snowpipe_streaming',
    ];

    backwardCompatibilityDestinationNames.forEach((dest) => {
      backwardCompatibilityFlags.forEach((flag) => {
        it(`${dest} accepts boolean ${flag} and rejects non-boolean values`, () => {
          const baseConfig = getWarehouseBaseConfig(dest);

          [true, false].forEach((value) => {
            expect(() => {
              validateConfig(dest, { ...baseConfig, [flag]: value }, 'destinations', true);
            }).not.toThrow();
          });

          ['false', 0, null].forEach((value) => {
            expect(() => {
              validateConfig(dest, { ...baseConfig, [flag]: value }, 'destinations', true);
            }).toThrow(`${flag} must be boolean`);
          });
        });
      });

      it(`${dest} omitting the backward-compatibility flags is valid`, () => {
        // Existing stored configs predate these flags, so absence must stay valid.
        const configWithoutFlags = { ...getWarehouseBaseConfig(dest) };
        backwardCompatibilityFlags.forEach((flag) => delete configWithoutFlags[flag]);

        expect(() => {
          validateConfig(dest, configWithoutFlags, 'destinations', true);
        }).not.toThrow();
      });
    });
  });

  // Source tests
  Object.keys(srcTcData).forEach((src: string, srcIdx: number) => {
    describe(`${srcIdx + 1}. Source - ${src}`, () => {
      srcTcData[src].forEach((td: Record<string, unknown>, tcIdx: number) => {
        it(`TC ${tcIdx + 1}${td.testTitle ? ` - ${td.testTitle}` : ''}`, async () => {
          if (td.result === true) {
            expect(
              validateConfig(src, td.config as Record<string, unknown>, 'sources', true),
            ).toBeUndefined();
          } else {
            expect(() => {
              validateConfig(src, td.config as Record<string, unknown>, 'sources', true);
            }).toThrow(JSON.stringify(td.err));
          }
        });
      });
    });
  });
});

describe('Google Cloud Pub/Sub destination UI config', () => {
  it('shows credentials or WIF fields based on the authentication method alone', () => {
    const { fields } = readJson('src/configurations/destinations/googlepubsub/ui-config.json')
      .uiConfig[0];
    const byValue = Object.fromEntries(
      fields.map((field: { value: string }) => [field.value, field]),
    );
    const wifKeys = [
      'workloadIdentityProjectNumber',
      'workloadIdentityPoolId',
      'workloadIdentityProviderId',
      'workloadIdentityTargetServiceAccount',
    ];
    expect(byValue.authMethod.defaultOption).toEqual({
      name: 'Service Account Key',
      value: 'serviceAccountKey',
    });
    expect(byValue.authMethod.preRequisites).toBeUndefined();
    expect(byValue.credentials).toMatchObject({ required: true, secret: true });
    // preRequisiteField (not preRequisites.fields) so the schema generator emits the
    // conditional allOf that schema.json contains.
    expect(byValue.credentials.preRequisites).toBeUndefined();
    expect(byValue.credentials.preRequisiteField).toEqual([
      { name: 'authMethod', selectedValue: 'serviceAccountKey' },
    ]);
    wifKeys.forEach((key) => {
      expect(byValue[key].preRequisites).toBeUndefined();
      expect(byValue[key].preRequisiteField).toEqual([
        { name: 'authMethod', selectedValue: 'workloadIdentityFederation' },
      ]);
    });
    expect(JSON.stringify(fields)).not.toContain('AMP_enable-googlepubsub');
    expect(byValue.workloadIdentityTargetServiceAccount.required).toBe(false);
    expect(byValue.workloadIdentityProjectNumber.footerNote).toContain(
      'assumed-role/data-plane-service-account/<workspaceID>',
    );
    expect(byValue.workloadIdentityProjectNumber.footerNote).toContain('Pub/Sub Publisher');
    const visible = (authMethod: string) =>
      ['authMethod', 'credentials', ...wifKeys].filter((key) =>
        (byValue[key].preRequisiteField ?? []).every(
          ({ name, selectedValue }: { name: string; selectedValue: string }) =>
            ({ authMethod }[name] === selectedValue),
        ),
      );
    expect(visible('serviceAccountKey')).toEqual(['authMethod', 'credentials']);
    expect(visible('workloadIdentityFederation')).toEqual(['authMethod', ...wifKeys]);
  });
});

describe('HTTP versioned authentication definitions', () => {
  const base = path.resolve('src/configurations/destinations/http');

  it('keeps the v1 inline credential definition and gated, account-linked v2', () => {
    const root = readJson(path.join(base, 'db-config.json'));
    const previous = readJson(path.join(base, 'versions/1/db-config.json'));
    expect(previous.version).toBe('1.0');
    expect(previous.status).toBe('supported');
    expect(previous.config.destConfig.defaultConfig).toContain('password');
    expect(previous.config.secretKeys).toEqual(['password', 'bearerToken', 'apiKeyValue']);
    expect(root.version).toBe('2.0');
    // Non-OAuth account fields are merged into the destination config and filtered by defaultConfig.
    expect(root.config.secretKeys).toEqual(['password', 'bearerToken', 'apiKeyValue']);
    expect(root.config.destConfig.defaultConfig).toEqual(
      expect.arrayContaining(['rudderAccountId', 'username', 'password', 'apiKeyName']),
    );
    expect(root.options.hidden.gate.flags).toEqual([
      { name: 'AMP_enable-http-v2-destination', value: false },
    ]);
  });

  it.each([
    ['http_basic_auth', 'optionsSchema', 'username', 'user', ['', 'u'.repeat(101)]],
    ['http_basic_auth', 'secretSchema', 'password', '', ['p'.repeat(101)]],
    ['http_bearer_token', 'secretSchema', 'bearerToken', 't'.repeat(2048), ['', 't'.repeat(2049)]],
    ['http_api_key', 'optionsSchema', 'apiKeyName', 'x-api-key', ['', 'my key']],
    ['http_api_key', 'secretSchema', 'apiKeyValue', 'key', ['', 'k'.repeat(101)]],
  ])(
    'validates %s %s credential bounds',
    (account, schemaKey, field, validValue, invalidValues) => {
      const schema = readJson(path.join(base, `accounts/${account}/schema.json`))[schemaKey];
      const validate = compileAccountSchema(schema);
      expect(validate({ [field]: validValue })).toBe(true);
      invalidValues.forEach((value: string) => expect(validate({ [field]: value })).toBe(false));
      expect(validate({})).toBe(field === 'password');
    },
  );
});

describe('Script URL integrity storage shape', () => {
  const sharedHashes = [
    ['adobe_analytics', 'proxyNormalUrlIntegrity', 'proxyNormalUrl'],
    ['adobe_analytics', 'proxyHeartbeatUrlIntegrity', 'proxyHeartbeatUrl'],
    ['ga4', 'sdkBaseUrlIntegrity', 'sdkBaseUrl'],
    ['ga4_v2', 'sdkBaseUrlIntegrity', 'sdkBaseUrl'],
    ['googleads', 'sdkBaseUrlIntegrity', 'sdkBaseUrl'],
  ];
  const webHashes = [
    ['rockerbox', 'customDomainIntegrity'],
    ['appcues', 'nativeSdkUrlIntegrity'],
    ['gtm', 'serverUrlIntegrity'],
    ['matomo', 'premiseUrlIntegrity'],
    ['post_affiliate_pro', 'urlIntegrity'],
    ['posthog', 'yourInstanceIntegrity'],
  ];

  it.each(sharedHashes)(
    '%s stores %s as a flat shared setting beside %s',
    (destination, key, url) => {
      const root = `src/configurations/destinations/${destination}`;
      const { destConfig } = readJson(`${root}/db-config.json`).config;
      const property = readJson(`${root}/schema.json`).configSchema.properties[key];
      expect(destConfig.defaultConfig).toEqual(expect.arrayContaining([url, key]));
      expect(destConfig.web ?? []).not.toContain(key);
      expect(property).toMatchObject({ type: 'string', pattern: expect.any(String) });
      expect(property.properties).toBeUndefined();
    },
  );

  it.each(webHashes)('%s keeps %s scoped to web', (destination, key) => {
    const root = `src/configurations/destinations/${destination}`;
    const { destConfig } = readJson(`${root}/db-config.json`).config;
    const property = readJson(`${root}/schema.json`).configSchema.properties[key];
    expect(destConfig.web).toContain(key);
    expect(destConfig.defaultConfig ?? []).not.toContain(key);
    expect(property).toMatchObject({
      type: 'object',
      properties: { web: { type: 'string', pattern: expect.any(String) } },
    });
  });
});

describe('Script URL integrity help text', () => {
  const hashNote =
    "Optional. Subresource Integrity (SRI) SHA384 hash of the script at the specified URL. The browser blocks the script if it doesn't match. You can enter up to 5 hashes separated by spaces, for example the old and new hash while you update the script. The host must allow CORS.";
  const urlRecommendation =
    'We recommend also setting the hash field so that we can verify its integrity.';
  const hashValidationMessage = 'Enter up to 5 sha384 hashes (sha384-<hash>).';
  const chips = {
    regex: '^sha384-[A-Za-z0-9+/]{64}$',
    regexErrorMessage: 'Invalid hash. Enter a sha384 hash (sha384-<hash>).',
    maxTextLength: 15,
  };
  const guide =
    'https://www.rudderstack.com/docs/sources/event-streams/sdks/rudderstack-javascript-sdk/load-js-sdk/#vendorsdkversionpolicy';
  const urlKeysByDestination: Record<string, string[]> = {
    adobe_analytics: ['proxyNormalUrl', 'proxyHeartbeatUrl'],
    appcues: ['nativeSdkUrl'],
    ga4: ['sdkBaseUrl'],
    googleads: ['sdkBaseUrl'],
    gtm: ['serverUrl'],
    matomo: ['premiseUrl'],
    post_affiliate_pro: ['url'],
    posthog: ['yourInstance'],
    rockerbox: ['customDomain'],
  };

  const getFields = (value: unknown): Record<string, unknown>[] => {
    if (Array.isArray(value)) {
      return value.flatMap(getFields);
    }
    if (value && typeof value === 'object') {
      const field = value as Record<string, unknown>;
      return [field, ...Object.values(field).flatMap(getFields)];
    }
    return [];
  };

  Object.entries(urlKeysByDestination).forEach(([destination, urlKeys]) => {
    it(`${destination} shows the approved guidance and guide link beside each URL and hash`, () => {
      const ui = readJson(`src/configurations/destinations/${destination}/ui-config.json`);
      const fields = getFields(ui).filter((field) => field.type === 'textInput');
      urlKeys.forEach((urlKey) => {
        const fieldFor = (key: string) =>
          fields.find((field) => (field.configKey ?? field.value) === key);
        const hash = fieldFor(`${urlKey}Integrity`);
        const url = fieldFor(urlKey);
        expect(hash).toBeDefined();
        expect(url).toBeDefined();
        const hashNoteValue = hash?.note ?? hash?.footerNote;
        const urlNoteValue = url?.note ?? url?.footerNote;
        const noteText = (value: unknown) => (Array.isArray(value) ? value[0] : value);
        const noteLink = (field: Record<string, unknown>, value: unknown) =>
          Array.isArray(value) ? value[1] : field.footerURL;
        expect(noteText(hashNoteValue)).toBe(hashNote);
        expect(hash?.regexErrorMessage).toBe(hashValidationMessage);
        expect(hash?.chips).toEqual(chips);
        expect(hash?.regex).toBe('^$|^sha384-[A-Za-z0-9+/]{64}( sha384-[A-Za-z0-9+/]{64}){0,4}$');
        const urlText = noteText(urlNoteValue) as string;
        expect(urlText.endsWith(urlRecommendation)).toBe(true);
        if (urlText !== urlRecommendation) {
          expect(urlText).toContain(`. ${urlRecommendation}`);
        }
        expect(noteLink(hash!, hashNoteValue)).toEqual({ text: 'Learn more', link: guide });
        expect(noteLink(url!, urlNoteValue)).toEqual({ text: 'Learn more', link: guide });
      });
    });
  });
});

describe('Google Ads Offline Conversions UI config', () => {
  const uiConfigPath = path.resolve(
    'src/configurations/destinations/google_adwords_offline_conversions/ui-config.json',
  );
  const { uiConfig } = JSON.parse(fs.readFileSync(uiConfigPath, 'utf-8'));
  const connectionFields = uiConfig.baseTemplate[0].sections[0].groups[0].fields;
  const mappingTabs = uiConfig.redirectGroups.eventMapping.tabs;
  const mappingFields = mappingTabs.flatMap(
    (tab: { fields: Record<string, unknown>[] }) => tab.fields,
  );
  const accountDependencies = ['rudderAccountId', 'customerId', 'subAccount', 'loginCustomerId'];
  const featureFlag = 'AMP_enable-google-ads-customer-picker';
  type FeatureFlagPrerequisite = { configKey: string; value?: boolean };
  type FieldPrerequisite = { configKey: string; value?: unknown; exists?: boolean };
  type UiField = {
    type: string;
    configKey: string;
    preRequisites?: {
      fields?: FieldPrerequisite[];
      featureFlags?: FeatureFlagPrerequisite[];
      prerequisitesCondition?: string;
    };
    columns?: UiField[];
    [key: string]: unknown;
  };

  const getFeatureFlags = (field: {
    preRequisites: { featureFlags: FeatureFlagPrerequisite[] };
  }) => {
    const flags = field.preRequisites.featureFlags;
    expect(flags).toHaveLength(1);
    expect(flags[0].configKey).toBe(featureFlag);
    return flags;
  };

  const getFlagValue = (field: { preRequisites: { featureFlags: FeatureFlagPrerequisite[] } }) =>
    getFeatureFlags(field)[0].value;

  const isVisible = (
    field: UiField,
    featureEnabled: boolean | undefined,
    config: Record<string, unknown> = { rudderAccountId: 'account-id', subAccount: true },
  ) => isFieldVisible(field, { featureFlag, featureEnabled, config });

  it('uses the shared gated account picker and inverse-gates the manual fields', () => {
    const customerFields = connectionFields.filter(
      (field: { configKey: string }) => field.configKey === 'customerId',
    );
    expect(customerFields).toHaveLength(2);

    const accountPicker = customerFields.find(
      (field: { type: string }) => field.type === 'nestedSelect',
    );
    expect(accountPicker).toMatchObject({
      note: 'Select a manager account or descendant account. Selecting the top-level account clears the login customer ID; selecting a descendant uses the top-level account as the login customer ID',
      configKey: 'customerId',
      apiName: 'getConfigData',
      apiDependencies: ['rudderAccountId'],
      allowNonLeafSelection: true,
      required: true,
      preRequisites: {
        fields: [{ configKey: 'rudderAccountId', exists: true }],
        featureFlags: [{ configKey: featureFlag, value: true }],
      },
    });
    expect(accountPicker).not.toHaveProperty('selectionOnly');
    expect(accountPicker).not.toHaveProperty('valueMode');

    const manualFields = connectionFields.filter((field: { type: string; configKey: string }) =>
      ['textInput:customerId', 'checkbox:subAccount', 'textInput:loginCustomerId'].includes(
        `${field.type}:${field.configKey}`,
      ),
    );
    expect(manualFields).toHaveLength(3);
    manualFields.forEach(
      (field: { preRequisites: { featureFlags: FeatureFlagPrerequisite[] } }) => {
        expect(getFeatureFlags(field)).toEqual([{ configKey: featureFlag }]);
      },
    );
    expect(
      manualFields.find((field: { configKey: string }) => field.configKey === 'loginCustomerId')
        .preRequisites.fields,
    ).toEqual([{ configKey: 'subAccount', value: true }]);
  });

  it('shows exactly one account-control set for missing, disabled, and enabled flags', () => {
    const accountControlFields = connectionFields.filter(
      (field: { type: string; configKey: string }) =>
        [
          'nestedSelect:customerId',
          'textInput:customerId',
          'checkbox:subAccount',
          'textInput:loginCustomerId',
        ].includes(`${field.type}:${field.configKey}`),
    );
    const visibleAccountControls = (featureEnabled: boolean | undefined) =>
      accountControlFields
        .filter((field: UiField) => isVisible(field, featureEnabled))
        .map((field: { type: string; configKey: string }) => `${field.type}:${field.configKey}`);

    expect(visibleAccountControls(undefined)).toEqual([
      'textInput:customerId',
      'checkbox:subAccount',
      'textInput:loginCustomerId',
    ]);
    expect(visibleAccountControls(false)).toEqual([
      'textInput:customerId',
      'checkbox:subAccount',
      'textInput:loginCustomerId',
    ]);
    expect(visibleAccountControls(true)).toEqual(['nestedSelect:customerId']);
  });

  it.each([
    ['eventsToConversionsNamesMapping', 'getConversionActions'],
    ['customVariables', 'getCustomVariables'],
  ])('%s has one dynamic and one legacy mapping variant', (configKey, apiName) => {
    const variants = mappingFields.filter(
      (field: { configKey: string }) => field.configKey === configKey,
    );
    expect(variants).toHaveLength(2);
    expect(variants.map(getFlagValue)).toEqual(expect.arrayContaining([true, undefined]));

    const dynamicVariant = variants.find(
      (field: Parameters<typeof getFlagValue>[0]) => getFlagValue(field) === true,
    );
    const legacyVariant = variants.find(
      (field: Parameters<typeof getFlagValue>[0]) => getFlagValue(field) === undefined,
    );
    const dynamicTarget = dynamicVariant.columns.find(
      (column: { configKey: string }) => column.configKey === 'to',
    );
    const legacyTarget = legacyVariant.columns.find(
      (column: { configKey: string }) => column.configKey === 'to',
    );

    expect(dynamicTarget).toMatchObject({
      type: 'dynamicDataSelect',
      configKey: 'to',
      apiName,
      apiDependencies: accountDependencies,
    });
    expect(legacyTarget).toMatchObject({ type: 'textInput', configKey: 'to' });
    expect(legacyTarget).not.toHaveProperty('apiName');
    expect(legacyTarget).not.toHaveProperty('apiDependencies');
    // The webapp's dynamicDataSelect doesn't render a placeholder, so the lookup column has none.
    expect(dynamicTarget).not.toHaveProperty('placeholder');

    const normalizedDynamic = JSON.parse(JSON.stringify(dynamicVariant));
    const normalizedLegacy = JSON.parse(JSON.stringify(legacyVariant));
    delete normalizedDynamic.preRequisites;
    delete normalizedLegacy.preRequisites;
    const normalizedDynamicTarget = normalizedDynamic.columns.find(
      (column: { configKey: string }) => column.configKey === 'to',
    );
    normalizedDynamicTarget.type = 'textInput';
    delete normalizedDynamicTarget.apiName;
    delete normalizedDynamicTarget.apiDependencies;
    delete normalizedLegacy.columns.find(
      (column: { configKey: string }) => column.configKey === 'to',
    ).placeholder;
    expect(normalizedDynamic).toEqual(normalizedLegacy);
  });

  it.each([
    ['eventsToConversionsNamesMapping', 'getConversionActions'],
    ['customVariables', 'getCustomVariables'],
  ])('%s renders exactly one lookup or legacy variant per flag state', (configKey, apiName) => {
    const variants = mappingFields.filter(
      (field: { configKey: string }) => field.configKey === configKey,
    );
    const visibleVariants = (featureEnabled: boolean | undefined) =>
      variants.filter((field: UiField) => isVisible(field, featureEnabled));

    [undefined, false].forEach((featureEnabled) => {
      const visible = visibleVariants(featureEnabled);
      expect({ featureEnabled, visibleCount: visible.length }).toEqual({
        featureEnabled,
        visibleCount: 1,
      });
      expect(getFlagValue(visible[0])).toBeUndefined();
      expect(visible[0].columns.find((column: UiField) => column.configKey === 'to')).toMatchObject(
        {
          type: 'textInput',
          configKey: 'to',
        },
      );
    });

    const visible = visibleVariants(true);
    expect(visible).toHaveLength(1);
    expect(getFlagValue(visible[0])).toBe(true);
    expect(visible[0].columns.find((column: UiField) => column.configKey === 'to')).toMatchObject({
      type: 'dynamicDataSelect',
      configKey: 'to',
      apiName,
      apiDependencies: accountDependencies,
    });
  });

  it('keeps the offline conversion type mapping unchanged', () => {
    const variants = mappingFields.filter(
      (field: { configKey: string }) => field.configKey === 'eventsToOfflineConversionsTypeMapping',
    );
    expect(variants).toEqual([
      {
        type: 'mapping',
        label: 'Map your events with Google Ads Offline Conversions',
        configKey: 'eventsToOfflineConversionsTypeMapping',
        default: [],
        columns: [
          {
            type: 'textInput',
            configKey: 'from',
            label: 'RudderStack event names',
            placeholder: 'e.g: Sign up completed',
            regex: '^(.{0,100})$',
          },
          {
            type: 'singleSelect',
            configKey: 'to',
            label: 'Google Ads offline conversions',
            options: [
              { label: 'Click', value: 'click' },
              { label: 'Call', value: 'call' },
              { label: 'Store', value: 'store' },
            ],
          },
        ],
      },
    ]);
  });
});

describe('Google Ads Remarketing Lists account picker configuration', () => {
  const destinationPath = path.resolve(
    'src/configurations/destinations/google_adwords_remarketing_lists',
  );
  const uiConfig = JSON.parse(
    fs.readFileSync(path.join(destinationPath, 'ui-config.json'), 'utf-8'),
  );
  const dbConfig = JSON.parse(
    fs.readFileSync(path.join(destinationPath, 'db-config.json'), 'utf-8'),
  );
  const connectionFields = uiConfig.uiConfig.baseTemplate[0].sections[0].groups[0].fields;
  const customerFields = connectionFields.filter(
    (field: { configKey: string }) => field.configKey === 'customerId',
  );
  const fieldByConfigKey = Object.fromEntries(
    connectionFields.map((field: { configKey: string }) => [field.configKey, field]),
  );
  const featureFlag = 'AMP_enable-google-ads-customer-picker';

  it('uses mutually exclusive hierarchy and flat customer account pickers', () => {
    expect(customerFields).toHaveLength(2);
    expect(customerFields.find((field: { type: string }) => field.type === 'nestedSelect')).toEqual(
      {
        type: 'nestedSelect',
        label: 'Customer ID',
        note: 'Select a manager account or descendant account. Selecting the top-level account clears the login customer ID; selecting a descendant uses the top-level account as the login customer ID',
        configKey: 'customerId',
        apiName: 'getConfigData',
        apiDependencies: ['rudderAccountId'],
        allowNonLeafSelection: true,
        required: true,
        placeholder: 'Select customer account',
        preRequisites: {
          fields: [{ configKey: 'rudderAccountId', exists: true }],
          featureFlags: [{ configKey: featureFlag, value: true }],
        },
      },
    );
    expect(
      customerFields.find((field: { apiName: string }) => field.apiName === 'customerAccounts'),
    ).toEqual({
      type: 'dynamicDataSelect',
      label: 'Customer ID',
      note: 'Select the Customer ID of your Google remarketing list',
      configKey: 'customerId',
      apiName: 'customerAccounts',
      required: true,
      apiDependencies: ['rudderAccountId'],
      placeholder: 'Select customer account',
      regex: '(^\\{\\{.*\\|\\|(.*)\\}\\}$)|(^env[.].+)|^(.{1,100})$',
      regexErrorMessage: 'Invalid Customer ID',
      preRequisites: {
        fields: [{ configKey: 'rudderAccountId', exists: true }],
        featureFlags: [{ configKey: featureFlag }],
      },
    });
  });

  it('inverse-gates the manual account controls while preserving login prerequisites', () => {
    expect(fieldByConfigKey.subAccount.required).toBe(true);
    expect(fieldByConfigKey.subAccount.preRequisites).toEqual({
      featureFlags: [{ configKey: featureFlag }],
    });
    expect(fieldByConfigKey.loginCustomerId.preRequisites).toEqual({
      fields: [{ configKey: 'subAccount', value: true }],
      featureFlags: [{ configKey: featureFlag }],
    });
  });

  it('keeps cloud audience and VDM list selection contracts unchanged', () => {
    expect(fieldByConfigKey.audienceId).toMatchObject({
      type: 'textInput',
      configKey: 'audienceId',
      preRequisites: {
        fields: [{ configKey: 'connectionMode.cloud', value: 'cloud' }],
      },
    });
    expect(fieldByConfigKey.audienceId.apiName).toBeUndefined();
    expect(JSON.stringify(uiConfig)).not.toContain('getRemarketingLists');
    expect(dbConfig.options.destinationFeatures.vdmLabels).toEqual({
      newAudienceAlternateLabel: 'Create New List',
      existingAudienceAlternateLabel: 'Use Existing List',
      audienceAlternateLabel: 'List Id',
    });
  });
});

describe('Destination Definition validation tests', () => {
  dests.forEach((dest) => {
    it(`${dest} - destination definition test`, async () => {
      const destDefConfig = await getDestinationDefinitionConfig(dest);
      await expect(
        validateDestinationDefinitions(destDefConfig, accountDefinitionsByName),
      ).resolves.toEqual(true);
    });

    const versionsPath = path.resolve(`src/configurations/destinations/${dest}/versions`);
    if (fs.existsSync(versionsPath)) {
      fs.readdirSync(versionsPath).forEach((major) => {
        const archivePath = path.join(versionsPath, major, 'db-config.json');
        if (fs.existsSync(archivePath)) {
          it(`${dest} - archived major ${major} definition test`, async () => {
            const archived = JSON.parse(fs.readFileSync(archivePath, 'utf-8'));
            // Lifecycle fields are archive-only; root definitions must remain strict.
            expect(['supported', 'retired']).toContain(archived.status);
            await expect(
              validateDestinationDefinitions(
                withoutArchiveLifecycleFields(archived),
                accountDefinitionsByName,
              ),
            ).resolves.toEqual(true);
          });
        }
      });
    }
  });

  const malformedDestDefConfigs = [
    {
      description: 'missing "name" and "displayName" properties',
      input: {
        version: '1.0',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
        },
      },
      expected:
        '[" must have required property \'name\'"," must have required property \'displayName\'"]',
    },
    {
      description: 'missing "version" property',
      input: {
        name: 'test',
        displayName: 'Test',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
        },
      },
      expected: '[" must have required property \'version\'"]',
    },
    {
      description: 'supportsVisualMapperV2 cannot be combined with VDMv1 mapper flags',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportsVisualMapperV2: true,
          supportsBlankAudienceCreation: true,
        },
      },
      expected: '["config must NOT be valid","config must match \\"then\\" schema"]',
    },
    {
      description: 'hybridModeCloudEventsFilter is not a valid map',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: [],
        },
      },
      expected: '["config.hybridModeCloudEventsFilter must be object"]',
    },
    {
      description: 'hybridModeCloudEventsFilter is empty map',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: {},
        },
      },
      expected: '["config.hybridModeCloudEventsFilter must NOT have fewer than 1 properties"]',
    },
    {
      description: 'hybridModeCloudEventsFilter has unsupported source types',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: {
            web: {
              messageType: ['track'],
            },
            differentSourceType: {
              messageType: ['page', 'group'],
            },
          },
        },
      },
      expected: '["config.hybridModeCloudEventsFilter must NOT have additional properties"]',
    },
    {
      description: 'hybridModeCloudEventsFilter has empty map for web source type',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: {
            web: {},
          },
        },
      },
      expected:
        '["config.hybridModeCloudEventsFilter.web must have required property \'messageType\'"]',
    },
    {
      description: 'hybridModeCloudEventsFilter has invalid fields for web source type',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: {
            web: {
              randomType: ['random_1', 'random_2'],
            },
          },
        },
      },
      expected:
        '["config.hybridModeCloudEventsFilter.web must have required property \'messageType\'","config.hybridModeCloudEventsFilter.web must NOT have additional properties"]',
    },
    {
      description:
        'hybridModeCloudEventsFilter has invalid values for "messageType" for web source type',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedSourceTypes: ['web'],
          hybridModeCloudEventsFilter: {
            web: {
              messageType: 'track',
            },
          },
        },
      },
      expected: '["config.hybridModeCloudEventsFilter.web.messageType must be array"]',
    },
    {
      description: 'hidden gate flag item is missing "value"',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG' }],
        },
      }),
      expected: "must have required property 'value'",
      exact: false,
    },
    {
      description: 'hidden gate flag item is missing "name"',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [{ value: true }],
        },
      }),
      expected: "must have required property 'name'",
      exact: false,
    },
    {
      description: 'hidden gate with multiple flags is missing "condition"',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [
            { name: 'AMP_TEST_FLAG', value: true },
            { name: 'TEST_BILLING_FEATURE', value: true },
          ],
        },
      }),
      expected: "must have required property 'condition'",
      exact: false,
    },
    {
      description: 'hidden gate has an unknown property',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: true }],
          unknownProperty: true,
        },
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'hidden gate flag item has an unknown property',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: true, unknownProperty: true }],
        },
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'hidden object mixes gate and legacy feature flag fields',
      input: getMinimalDestinationDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: false }],
        },
        featureFlagName: 'AMP_TEST_FLAG',
        featureFlagValue: false,
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'unknown top-level property is rejected',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        unknownTopLevelKey: true,
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
        },
      },
      expected: '[" must NOT have additional properties"]',
    },
    {
      description: 'unknown property under config.auth is rejected',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
          auth: {
            type: 'OAuth',
            unknownAuthKey: true,
          },
        },
      },
      expected: '["config.auth must NOT have additional properties"]',
    },
    {
      description: 'unknown property under config.supportedAccountDefinitions is rejected',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
          supportedAccountDefinitions: {
            rudderAccountId: ['someAccountDefinitionId'],
            unknownAccountKey: ['x'],
          },
        },
      },
      expected: '["config.supportedAccountDefinitions must NOT have additional properties"]',
    },
    {
      description: 'unknown property under options.hidden object variant is rejected',
      input: {
        name: 'test',
        displayName: 'Test',
        version: '1.0',
        config: {
          supportedSourceTypes: ['web'],
          destConfig: {
            defaultConfig: ['temp'],
          },
        },
        options: {
          hidden: {
            featureFlagName: 'AMP_test',
            featureFlagValue: false,
            unknownHiddenKey: 'x',
          },
        },
      },
      expected: 'must NOT have additional properties',
      exact: false,
    },
  ];

  it.each(malformedDestDefConfigs)('$description', async (testCase) => {
    await expectValidationError(
      validateDestinationDefinitions(testCase.input),
      testCase.expected,
      testCase.exact,
    );
  });

  it('accepts Visual Mapper V2 with legacy audience support', async () => {
    const destinationDefinition = getMinimalDestinationDefinition();

    await expect(
      validateDestinationDefinitions({
        ...destinationDefinition,
        config: {
          ...destinationDefinition.config,
          supportsVisualMapperV2: true,
          isAudienceSupported: true,
        },
      }),
    ).resolves.toEqual(true);
  });

  it('accepts boolean hidden', async () => {
    await expect(
      validateDestinationDefinitions(getMinimalDestinationDefinition(true)),
    ).resolves.toEqual(true);
  });

  it('rejects legacy hidden feature flag object', async () => {
    await expectValidationError(
      validateDestinationDefinitions(
        getMinimalDestinationDefinition({
          featureFlagName: 'AMP_TEST_FLAG',
          featureFlagValue: false,
        }),
      ),
      "must have required property 'gate'",
      false,
    );
  });

  it('accepts hidden gate with a single flag and no condition', async () => {
    await expect(
      validateDestinationDefinitions(
        getMinimalDestinationDefinition({
          gate: {
            flags: [{ name: 'AMP_TEST_FLAG', value: false }],
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('accepts hidden gate with a single flag and condition', async () => {
    await expect(
      validateDestinationDefinitions(
        getMinimalDestinationDefinition({
          gate: {
            flags: [{ name: 'AMP_TEST_FLAG', value: false }],
            condition: 'and',
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('accepts hidden gate with two flags and condition', async () => {
    await expect(
      validateDestinationDefinitions(
        getMinimalDestinationDefinition({
          gate: {
            flags: [
              { name: 'AMP_TEST_FLAG', value: false },
              { name: 'TEST_BILLING_FEATURE', value: false },
            ],
            condition: 'and',
          },
        }),
      ),
    ).resolves.toEqual(true);
  });
});

describe('Source Definition validation tests', () => {
  sources.forEach((src) => {
    it(`${src} - source definition test`, async () => {
      const srcDefConfig = await getSourceDefinitionConfig(src);
      await expect(validateSourceDefinitions(srcDefConfig)).resolves.toEqual(true);
    });
  });

  const malformedSrcDefConfigs = [
    {
      description: 'missing "name" and "displayName" properties',
      input: {
        type: 'cloud',
        category: 'webhook',
      },
      expected:
        '[" must have required property \'name\'"," must have required property \'displayName\'"]',
    },
    {
      description: 'internalSecretKeys with non-string items',
      input: {
        name: 'test_source',
        displayName: 'Test Source',
        type: 'cloud',
        category: 'webhook',
        options: {
          internalSecretKeys: [123, 'validString'],
        },
      },
      expected: '["options.internalSecretKeys.0 must be string"]',
    },
    {
      description: 'internalSecretKeys with duplicate items',
      input: {
        name: 'test_source',
        displayName: 'Test Source',
        type: 'cloud',
        category: 'webhook',
        options: {
          internalSecretKeys: ['apiKey', 'apiKey'],
        },
      },
      expected:
        '["options.internalSecretKeys must NOT have duplicate items (items ## 1 and 0 are identical)"]',
    },
    {
      description: 'hidden gate flag item is missing "value"',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG' }],
        },
      }),
      expected: "must have required property 'value'",
      exact: false,
    },
    {
      description: 'hidden gate flag item is missing "name"',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [{ value: true }],
        },
      }),
      expected: "must have required property 'name'",
      exact: false,
    },
    {
      description: 'hidden gate with multiple flags is missing "condition"',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [
            { name: 'AMP_TEST_FLAG', value: true },
            { name: 'TEST_BILLING_FEATURE', value: true },
          ],
        },
      }),
      expected: "must have required property 'condition'",
      exact: false,
    },
    {
      description: 'hidden gate has an unknown property',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: true }],
          unknownProperty: true,
        },
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'hidden gate flag item has an unknown property',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: true, unknownProperty: true }],
        },
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'hidden object mixes gate and legacy feature flag fields',
      input: getMinimalSourceDefinition({
        gate: {
          flags: [{ name: 'AMP_TEST_FLAG', value: false }],
        },
        featureFlagName: 'AMP_TEST_FLAG',
        featureFlagValue: false,
      }),
      expected: 'must NOT have additional properties',
      exact: false,
    },
    {
      description: 'config.supportedAccountDefinitions.rudderAccountId with non-array value',
      input: {
        name: 'test_source',
        displayName: 'Test Source',
        type: 'cloud',
        category: 'webhook',
        config: {
          supportedAccountDefinitions: {
            rudderAccountId: 'SOURCE_TEST_OAUTH',
          },
        },
      },
      expected: '["config.supportedAccountDefinitions.rudderAccountId must be array"]',
    },
    {
      description: 'config.supportedAccountDefinitions.rudderAccountId with empty array',
      input: {
        name: 'test_source',
        displayName: 'Test Source',
        type: 'cloud',
        category: 'webhook',
        config: {
          supportedAccountDefinitions: {
            rudderAccountId: [],
          },
        },
      },
      expected:
        '["config.supportedAccountDefinitions.rudderAccountId must NOT have fewer than 1 items"]',
    },
    {
      description: 'config.supportedAccountDefinitions with empty object',
      input: {
        name: 'test_source',
        displayName: 'Test Source',
        type: 'cloud',
        category: 'webhook',
        config: {
          supportedAccountDefinitions: {},
        },
      },
      expected: '["config.supportedAccountDefinitions must NOT have fewer than 1 properties"]',
    },
  ];

  it.each(malformedSrcDefConfigs)('$description', async (testCase) => {
    await expectValidationError(
      validateSourceDefinitions(testCase.input),
      testCase.expected,
      testCase.exact,
    );
  });

  it('accepts boolean hidden', async () => {
    await expect(validateSourceDefinitions(getMinimalSourceDefinition(true))).resolves.toEqual(
      true,
    );
  });

  it('rejects legacy hidden feature flag object', async () => {
    await expectValidationError(
      validateSourceDefinitions(
        getMinimalSourceDefinition({
          featureFlagName: 'AMP_TEST_FLAG',
          featureFlagValue: false,
        }),
      ),
      "must have required property 'gate'",
      false,
    );
  });

  it('accepts hidden gate with a single flag and no condition', async () => {
    await expect(
      validateSourceDefinitions(
        getMinimalSourceDefinition({
          gate: {
            flags: [{ name: 'AMP_TEST_FLAG', value: false }],
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('accepts hidden gate with a single flag and condition', async () => {
    await expect(
      validateSourceDefinitions(
        getMinimalSourceDefinition({
          gate: {
            flags: [{ name: 'AMP_TEST_FLAG', value: false }],
            condition: 'and',
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('accepts hidden gate with two flags and condition', async () => {
    await expect(
      validateSourceDefinitions(
        getMinimalSourceDefinition({
          gate: {
            flags: [
              { name: 'AMP_TEST_FLAG', value: false },
              { name: 'TEST_BILLING_FEATURE', value: false },
            ],
            condition: 'and',
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('config.supportedAccountDefinitions.rudderAccountId with valid array value is accepted', async () => {
    const srcDefConfig = {
      name: 'test_source',
      displayName: 'Test Source',
      type: 'cloud',
      category: 'webhook',
      config: {
        supportedAccountDefinitions: {
          rudderAccountId: ['SOURCE_TEST_OAUTH'],
        },
      },
    };
    await expect(validateSourceDefinitions(srcDefConfig)).resolves.toEqual(true);
  });
});

describe('Account Definition validation tests', () => {
  const destinationAccounts = getAccountNames('destinations');
  destinationAccounts.forEach((account) => {
    const [integration, accountName] = account.split('/');
    it(`${integration}/${accountName} - account definition test`, async () => {
      const accDefConfig = await getAccountDefinitionConfig(
        integration,
        accountName,
        'destinations',
      );
      await expect(validateAccountDefinitions(accDefConfig)).resolves.toEqual(true);
    });
  });

  const sourceAccounts = getAccountNames('sources');
  sourceAccounts.forEach((account) => {
    const [integration, accountName] = account.split('/');
    it(`${integration}/${accountName} - account definition test`, async () => {
      const accDefConfig = await getAccountDefinitionConfig(integration, accountName, 'sources');
      await expect(validateAccountDefinitions(accDefConfig)).resolves.toEqual(true);
    });
  });

  describe('Zendesk OAuth account options', () => {
    const account = getAccountDefinitionSchema('zendesk', 'zendesk_oauth', 'destinations');
    const validate = compileAccountSchemaWithErrorMessages(account.optionsSchema);

    it('accepts a single Zendesk tenant label', () => {
      ['mycompany', 'team-42', 'A', 'a'.repeat(63)].forEach((subdomain) => {
        expect(validate({ subdomain })).toBe(true);
      });
    });

    it('requires the subdomain and rejects hosts, URLs, and malformed labels', () => {
      expect(validate({})).toBe(false);
      expect(validate.errors?.[0]?.message).toBe("must have required property 'subdomain'");
      [
        '',
        'mycompany.zendesk.com',
        'https://mycompany.zendesk.com',
        'a.b',
        '-bad',
        'bad-',
        'a b',
        'a'.repeat(64),
      ].forEach((subdomain) => {
        expect(validate({ subdomain })).toBe(false);
        expect(validate.errors?.[0]?.message).toBe(
          'Enter only your Zendesk subdomain (no .zendesk.com)',
        );
      });
    });
  });

  describe('Customer.io API key accounts', () => {
    const cases = [
      {
        integration: 'customerio_audience',
        account: 'customerio_audience_api_key',
        name: 'DESTINATION_CUSTOMERIO_AUDIENCE_API_KEY',
        optionFields: ['siteId', 'region'],
        secretFields: ['apiKey', 'appApiKey'],
        options: { siteId: 'site-1', region: 'EU' },
        secrets: { apiKey: 'track-key', appApiKey: 'app-key' },
        requiredOption: 'siteId',
        enumOption: 'region',
      },
      {
        integration: 'customerio',
        account: 'customerio_api_key',
        name: 'DESTINATION_CUSTOMERIO_API_KEY',
        optionFields: ['siteID', 'datacenter'],
        secretFields: ['apiKey'],
        options: { siteID: 'site-1', datacenter: 'EU' },
        secrets: { apiKey: 'track-key' },
        requiredOption: 'siteID',
        enumOption: 'datacenter',
      },
    ];

    describe.each(cases)('$name', (c) => {
      const { optionsSchema, secretSchema } = getAccountDefinitionSchema(
        c.integration,
        c.account,
        'destinations',
      );
      const dest = () =>
        getAccountDefinitionConfig(c.integration, c.account, 'destinations').then((a) => ({
          account: a,
          root: readJson(`src/configurations/destinations/${c.integration}/db-config.json`),
        }));

      it('declares the keys the destination config already uses', async () => {
        const { account, root } = await dest();
        expect(account.name).toBe(c.name);
        expect(account.type).toBe(c.integration);
        expect(account.category).toBe('destination');
        expect(account.authenticationType).toBe('api_key');
        expect(account.config.optionFields).toEqual(c.optionFields);
        expect(account.config.secretFields).toEqual(c.secretFields);
        expect(root.config.supportedAccountDefinitions.rudderAccountId).toEqual([c.name]);
        expect(root.config.destConfig.defaultConfig).toEqual(
          expect.arrayContaining(['rudderAccountId', ...c.optionFields, ...c.secretFields]),
        );
        expect(root.config.secretKeys).toEqual(expect.arrayContaining(c.secretFields));
      });

      it('accepts valid options and secrets', () => {
        expect(compileAccountSchemaWithErrorMessages(optionsSchema)(c.options)).toBe(true);
        expect(compileAccountSchemaWithErrorMessages(secretSchema)(c.secrets)).toBe(true);
      });

      it('requires the site identifier option', () => {
        const validate = compileAccountSchemaWithErrorMessages(optionsSchema);
        expect(validate({})).toBe(false);
        expect(validate.errors?.map((e) => e.message)).toContain(
          `must have required property '${c.requiredOption}'`,
        );
      });

      it('rejects an unknown data center and defaults an omitted one to US', () => {
        const validate = compileAccountSchemaWithErrorMessages(optionsSchema);
        expect(validate({ ...c.options, [c.enumOption]: 'IN' })).toBe(false);
        const withoutEnum: Record<string, unknown> = { ...c.options };
        delete withoutEnum[c.enumOption];
        expect(validate(withoutEnum)).toBe(true);
        expect(withoutEnum[c.enumOption]).toBe('US');
      });

      it('requires every secret and rejects empty ones', () => {
        const validate = compileAccountSchemaWithErrorMessages(secretSchema);
        expect(validate({})).toBe(false);
        c.secretFields.forEach((field) => {
          expect(validate({ ...c.secrets, [field]: '' })).toBe(false);
        });
      });
    });
    // apiKey stays a secret (masked, encrypted, left out of CLI import) yet device-mode SDKs need
    // it, so includeKeys lists it and the account secretField is the validator's opt-in.
    it('customerio exposes its account-backed apiKey secret to device mode', async () => {
      // Read per call: validateDestinationDefinitions applies AJV defaults to its argument.
      const root = () => readJson('src/configurations/destinations/customerio/db-config.json');
      expect(root().config.secretKeys).toEqual(['apiKey']);
      expect(root().config.includeKeys).toContain('apiKey');
      await expect(
        validateDestinationDefinitions(root(), accountDefinitionsByName),
      ).resolves.toEqual(true);
      await expect(validateDestinationDefinitions(root())).rejects.toThrow(
        /Secret keys must not be exposed to client-side.*apiKey/,
      );
    });
  });

  describe.each(['custom_audience_client_credentials', 'custom_audience_oauth_auth_code'])(
    '%s account schema',
    (accountName) => {
      const { optionsSchema, secretSchema } = getAccountDefinitionSchema(
        'custom_audience',
        accountName,
        'destinations',
      );
      const baseOptions = {
        ...(accountName === 'custom_audience_oauth_auth_code' && {
          authorizationUrl: 'https://auth.example.com/authorize',
        }),
        tokenUrl: 'https://auth.example.com/token',
        clientId: 'client-id',
      };

      it('does not add defaults to an options PATCH', () => {
        const options = { ...baseOptions };
        expect(compileAccountSchemaWithErrorMessages(optionsSchema)(options)).toBe(true);
        expect(options).toEqual(baseOptions);
      });

      it('rejects every reserved extra token parameter name, regardless of case', () => {
        const validate = compileAccountSchemaWithErrorMessages(optionsSchema);
        const reservedKeys = [
          'client_id',
          'client_secret',
          'code',
          'code_challenge',
          'code_challenge_method',
          'code_verifier',
          'grant_type',
          'redirect_uri',
          'refresh_token',
          'response_type',
          'scope',
          'state',
        ];
        reservedKeys.forEach((key) => {
          [`${key}=x`, `audience=x&${key.toUpperCase()}=y`].forEach((params) => {
            expect(validate({ ...baseOptions, extraTokenParams: params })).toBe(false);
            expect(validate.errors?.[0]?.message).toBe(
              'Extra token parameters cannot use reserved OAuth parameter names (for example, scope or client_id)',
            );
          });
        });
        expect(validate({ ...baseOptions, extraTokenParams: 'audience=x&client%5Fid=y' })).toBe(
          false,
        );
        expect(validate.errors?.[0]?.message).toBe(
          'Extra token parameters cannot use reserved OAuth parameter names (for example, scope or client_id)',
        );
        expect(validate({ ...baseOptions, extraTokenParams: '?scope=x' })).toBe(false);
      });

      it('accepts reserved words in values and enforces the 2,000-character limit', () => {
        const validate = compileAccountSchemaWithErrorMessages(optionsSchema);
        expect(
          validate({ ...baseOptions, extraTokenParams: 'audience=scope&resource=client_secret' }),
        ).toBe(true);
        expect(validate({ ...baseOptions, extraTokenParams: 'audience=%73cope' })).toBe(true);
        expect(validate({ ...baseOptions, extraTokenParams: 'x'.repeat(2000) })).toBe(true);
        expect(validate({ ...baseOptions, extraTokenParams: 'x'.repeat(2001) })).toBe(false);
        expect(validate.errors?.[0]?.message).toBe('Enter token parameters up to 2000 characters');
      });

      it('rejects a whitespace-only client secret', () => {
        const validate = compileAccountSchemaWithErrorMessages(secretSchema);
        expect(validate({ clientSecret: 'secret value' })).toBe(true);
        expect(validate({ clientSecret: ' \t ' })).toBe(false);
        expect(validate.errors?.[0]?.message).toBe(
          'Enter a client secret between 1 and 500 characters that is not only whitespace',
        );
      });
    },
  );

  // The `combinedSchema` if/then/else is the only thing binding an auth branch to the
  // credential it needs: the standalone `secretSchema` of these warehouse source accounts
  // accepts any object, and `scripts/validate_account_definitions.py` only walks
  // `src/configurations/destinations`, so nothing else in this repo exercises it.
  const accountSchemaMetaSchemaPath = path.resolve(
    'src/schemas/account/account-schema-schema.json',
  );

  const bigQueryWifPayload = () => ({
    options: {
      project: 'customer-project',
      authMethod: 'workloadIdentityFederation',
      workloadIdentityProjectNumber: '123456789012',
      workloadIdentityPoolId: 'rudderstack-pool',
      workloadIdentityProviderId: 'rudderstack-aws',
    },
    secret: {},
  });

  const bigQueryKeyPayload = () => ({
    options: {
      project: 'customer-project',
      authMethod: 'serviceAccountKey',
    },
    secret: { credentials: '{"type":"service_account"}' },
  });

  it('SOURCE_BIGQUERY account schema is valid against the account schema meta-schema', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const metaSchema = JSON.parse(fs.readFileSync(accountSchemaMetaSchemaPath, 'utf-8'));
    const validateAccountSchema = compileAccountSchema(metaSchema);

    const isValid = validateAccountSchema(accountSchema);
    expect(validateAccountSchema.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
    expect(accountSchema.combinedSchema).toBeDefined();
  });

  it('SOURCE_BIGQUERY combinedSchema accepts WIF, keyed, and legacy accounts', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);
    const validateOptions = compileAccountSchema(accountSchema.optionsSchema);
    const domainScopedWifOptions = {
      ...bigQueryWifPayload().options,
      project: 'example.com:analytics-prod-123456',
    };

    expect(validateCombined(bigQueryWifPayload())).toBe(true);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        secret: { credentials: '' },
      }),
    ).toBe(true);
    expect(validateCombined(bigQueryKeyPayload())).toBe(true);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: domainScopedWifOptions,
      }),
    ).toBe(true);
    expect(
      validateOptions({
        ...bigQueryKeyPayload().options,
        project: 'google.com:abc',
      }),
    ).toBe(true);
    expect(
      validateCombined({
        options: {
          project: 'legacy-project',
          serviceAccount: 'legacy@legacy-project.iam.gserviceaccount.com',
        },
        secret: { credentials: '{"type":"service_account"}' },
      }),
    ).toBe(true);
    expect(
      validateCombined({
        ...bigQueryKeyPayload(),
        options: { ...bigQueryKeyPayload().options, project: 'google.com:abc' },
      }),
    ).toBe(true);
  });

  it.each([
    'workloadIdentityProjectNumber',
    'workloadIdentityPoolId',
    'workloadIdentityProviderId',
  ])('SOURCE_BIGQUERY WIF requires %s', (field) => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);
    const payload = bigQueryWifPayload();
    delete payload.options[field as keyof typeof payload.options];

    expect(validateCombined(payload)).toBe(false);
  });

  it.each([
    'workloadIdentityProjectNumber',
    'workloadIdentityPoolId',
    'workloadIdentityProviderId',
  ])('SOURCE_BIGQUERY WIF rejects an empty %s', (field) => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: { ...bigQueryWifPayload().options, [field]: '' },
      }),
    ).toBe(false);
  });

  it('SOURCE_BIGQUERY combinedSchema requires non-empty credentials on keyed and legacy accounts', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(validateCombined({ ...bigQueryKeyPayload(), secret: {} })).toBe(false);
    expect(validateCombined({ options: { project: 'legacy-project' }, secret: {} })).toBe(false);
    expect(validateCombined({ ...bigQueryKeyPayload(), secret: { credentials: '' } })).toBe(false);
  });

  it('SOURCE_BIGQUERY combinedSchema rejects unknown authentication methods', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryKeyPayload(),
        options: { ...bigQueryKeyPayload().options, authMethod: 'workloadIdentity' },
      }),
    ).toBe(false);
  });

  it('SOURCE_BIGQUERY combinedSchema ignores inactive WIF values on keyed and legacy accounts', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);
    const validateOptions = compileAccountSchema(accountSchema.optionsSchema);
    const inactiveWifValues = {
      workloadIdentityProjectNumber: 'not-a-number',
      workloadIdentityPoolId: 'INVALID POOL',
      workloadIdentityProviderId: 'INVALID PROVIDER',
      workloadIdentityTargetServiceAccount: 'not-a-service-account',
    };

    expect(
      validateCombined({
        ...bigQueryKeyPayload(),
        options: { ...bigQueryKeyPayload().options, ...inactiveWifValues },
      }),
    ).toBe(true);
    expect(
      validateOptions({
        ...bigQueryKeyPayload().options,
        ...inactiveWifValues,
      }),
    ).toBe(true);
    expect(
      validateCombined({
        options: { project: 'legacy-project', ...inactiveWifValues },
        secret: { credentials: '{"type":"service_account"}' },
      }),
    ).toBe(true);
  });

  it('SOURCE_BIGQUERY combinedSchema rejects stored service-account credentials for WIF accounts', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          serviceAccount: 'stale@customer-project.iam.gserviceaccount.com',
        },
        secret: { credentials: '{"type":"service_account"}' },
      }),
    ).toBe(false);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        secret: { unexpectedSecret: 'must-not-be-stored' },
      }),
    ).toBe(false);
  });

  it('SOURCE_BIGQUERY WIF fields use the destination-compatible identifier patterns', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityProviderId: '1234',
        },
      }),
    ).toBe(true);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityProviderId: 'gcp-provider',
        },
      }),
    ).toBe(false);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityProjectNumber: 'project-number',
        },
      }),
    ).toBe(false);
    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityPoolId: 'gcp-pool',
        },
      }),
    ).toBe(false);
  });

  it.each([
    'rudderstack@customer-project.iam.gserviceaccount.com',
    'sa@proj.example.com.iam.gserviceaccount.com',
    '123-compute@developer.gserviceaccount.com',
    'app@appspot.gserviceaccount.com',
  ])('SOURCE_BIGQUERY WIF accepts target service account %s', (targetServiceAccount) => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityTargetServiceAccount: targetServiceAccount,
        },
      }),
    ).toBe(true);
  });

  it('SOURCE_BIGQUERY WIF accepts an empty target service account for direct federation', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityTargetServiceAccount: '',
        },
      }),
    ).toBe(true);
  });

  it.each([
    'sa@proj:evil.iam.gserviceaccount.com',
    'sa@proj/evil.iam.gserviceaccount.com',
    'sa@proj.iam.gserviceaccount.com?audience=attacker',
    'sa@proj.iam.gserviceaccount.com#fragment',
    'sa @proj.iam.gserviceaccount.com',
  ])('SOURCE_BIGQUERY WIF rejects invalid target service account %p', (targetServiceAccount) => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(
      validateCombined({
        ...bigQueryWifPayload(),
        options: {
          ...bigQueryWifPayload().options,
          workloadIdentityTargetServiceAccount: targetServiceAccount,
        },
      }),
    ).toBe(false);
  });

  it('SOURCE_BIGQUERY db-config option and secret fields match its schema properties', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'bigquery',
      'SOURCE_BIGQUERY',
      'sources',
    );
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');

    expect([...accountConfig.config.optionFields].sort()).toEqual(
      Object.keys(accountSchema.optionsSchema.properties).sort(),
    );
    expect([...accountConfig.config.secretFields].sort()).toEqual(
      Object.keys(accountSchema.secretSchema.properties).sort(),
    );
  });

  it('SOURCE_BIGQUERY UI gates WIF fields while retaining key fields when the flag is off', () => {
    const uiConfigPath = path.resolve('src/configurations/sources/bigquery/ui-config.json');
    const uiConfig = JSON.parse(fs.readFileSync(uiConfigPath, 'utf-8'));
    const { fields } = uiConfig.uiConfig[0];
    const fieldByValue = Object.fromEntries(
      fields
        .filter((field: { value: string }) => field.value !== 'project')
        .map((field: { value: string }) => [field.value, field]),
    );
    const projectFields = fields.filter((field: { value: string }) => field.value === 'project');
    expect(projectFields).toHaveLength(2);
    const keyProjectField = projectFields.find((field: { readOnly?: boolean }) => field.readOnly);
    const wifProjectField = projectFields.find(
      (field: { readOnly?: boolean }) => field.readOnly !== true,
    );
    expect(keyProjectField).toBeDefined();
    expect(wifProjectField).toBeDefined();
    const featureFlag = 'AMP_enable-bigquery-source-workload-identity-federation';

    const enabledFeatureFlag = [{ configKey: featureFlag, value: true }];
    const disabledFeatureFlag = [{ configKey: featureFlag }];
    const wifFieldPrerequisites = {
      fields: [{ configKey: 'authMethod', value: 'workloadIdentityFederation' }],
      featureFlags: enabledFeatureFlag,
    };
    const keyFieldPrerequisites = {
      fields: [{ configKey: 'authMethod', value: 'serviceAccountKey' }],
      featureFlags: disabledFeatureFlag,
      prerequisitesCondition: 'or',
    };

    expect(fieldByValue.authMethod.preRequisites).toEqual({
      featureFlags: enabledFeatureFlag,
    });
    expect(fieldByValue.authMethod.preRequisiteFeatureFlag).toBeUndefined();
    expect(fieldByValue.authMethod.defaultOption.value).toBe('serviceAccountKey');
    expect(fieldByValue.authMethod.footerNote).not.toContain('Workload Identity Federation');
    expect(fieldByValue.authMethod.footerNote).not.toContain(
      'assumed-role/data-plane-service-account/<workspaceID>',
    );
    expect(fieldByValue.workloadIdentityProjectNumber.footerNote).toContain(
      'Workload Identity Federation',
    );
    expect(fieldByValue.workloadIdentityProjectNumber.footerNote).toContain(
      'assumed-role/data-plane-service-account/<workspaceID>',
    );
    expect(fieldByValue.workloadIdentityProjectNumber.footerNote).toContain('not the whole role');
    expect(fieldByValue.workloadIdentityProjectNumber.footerNote).toContain(
      'optionally impersonate your service account',
    );
    expect(fieldByValue.credentials.preRequisites).toEqual(keyFieldPrerequisites);
    expect(fieldByValue.serviceAccount.preRequisites).toEqual(
      fieldByValue.credentials.preRequisites,
    );
    expect(keyProjectField.preRequisites).toEqual(keyFieldPrerequisites);
    expect(wifProjectField.preRequisites).toEqual(wifFieldPrerequisites);

    const { preRequisites: _keyProjectPrerequisites, ...keyProjectDevelopShape } = keyProjectField;
    expect(JSON.stringify(keyProjectDevelopShape)).toBe(
      JSON.stringify({
        type: 'textInput',
        label: 'Project ID',
        labelNote: 'GCP Project ID where your BigQuery database is located.',
        value: 'project',
        regex: '^(.{0,100})$',
        regexErrorMessage: 'Invalid Value',
        required: true,
        infoTooltip: 'Inferred from project_id field in the credentials settings.',
        addInAccountSummary: true,
        readOnly: true,
        obtainValueFromField: {
          name: 'credentials',
          key: 'project_id',
        },
      }),
    );
    expect(wifProjectField).toMatchObject({
      type: 'textInput',
      value: 'project',
      required: true,
      regex: '^(?:[a-z][a-z0-9.-]*[a-z0-9]:)?[a-z][a-z0-9-]{4,28}[a-z0-9]$',
    });

    [
      'workloadIdentityProjectNumber',
      'workloadIdentityPoolId',
      'workloadIdentityProviderId',
      'workloadIdentityTargetServiceAccount',
    ].forEach((fieldName) => {
      expect(fieldByValue[fieldName].preRequisites).toEqual(wifFieldPrerequisites);
      expect(fieldByValue[fieldName].preRequisiteFeatureFlag).toBeUndefined();
      expect(fieldByValue[fieldName].preRequisiteField).toBeUndefined();
    });
    expect(fieldByValue.workloadIdentityTargetServiceAccount.required).toBe(false);

    const isVisible = (
      field: { preRequisites?: VisibilityPrerequisites },
      authMethod: string | undefined,
      featureEnabled: boolean | undefined,
    ) => isFieldVisible(field, { featureFlag, featureEnabled, config: { authMethod } });
    const visibleFields = (authMethod: string | undefined, featureEnabled: boolean | undefined) =>
      fields
        .filter((field: { value: string }) => isVisible(field, authMethod, featureEnabled))
        .map((field: { value: string; readOnly?: boolean }) => {
          if (field.value !== 'project') return field.value;
          return field.readOnly ? 'keyProject' : 'wifProject';
        });

    const states = [
      {
        name: 'missing flag with service account key',
        authMethod: 'serviceAccountKey',
        featureEnabled: undefined,
        expected: ['credentials', 'keyProject', 'serviceAccount'],
      },
      {
        name: 'missing flag with workload identity federation',
        authMethod: 'workloadIdentityFederation',
        featureEnabled: undefined,
        expected: ['credentials', 'keyProject', 'serviceAccount'],
      },
      {
        name: 'disabled flag with service account key',
        authMethod: 'serviceAccountKey',
        featureEnabled: false,
        expected: ['credentials', 'keyProject', 'serviceAccount'],
      },
      {
        name: 'disabled flag with workload identity federation',
        authMethod: 'workloadIdentityFederation',
        featureEnabled: false,
        expected: ['credentials', 'keyProject', 'serviceAccount'],
      },
      {
        name: 'enabled flag with service account key',
        authMethod: 'serviceAccountKey',
        featureEnabled: true,
        expected: ['authMethod', 'credentials', 'keyProject', 'serviceAccount'],
      },
      {
        name: 'enabled flag with workload identity federation',
        authMethod: 'workloadIdentityFederation',
        featureEnabled: true,
        expected: [
          'authMethod',
          'wifProject',
          'workloadIdentityProjectNumber',
          'workloadIdentityPoolId',
          'workloadIdentityProviderId',
          'workloadIdentityTargetServiceAccount',
        ],
      },
      {
        name: 'legacy edit without auth method or feature flag',
        authMethod: undefined,
        featureEnabled: undefined,
        expected: ['credentials', 'keyProject', 'serviceAccount'],
      },
    ];
    states.forEach(({ name, authMethod, featureEnabled, expected }) => {
      const visible = visibleFields(authMethod, featureEnabled);
      expect({ name, visible }).toEqual({ name, visible: expected });
      const visibleWifExplanations = fields.filter(
        (field: { footerNote?: string }) =>
          isVisible(field, authMethod, featureEnabled) &&
          field.footerNote?.includes('assumed-role/data-plane-service-account/<workspaceID>'),
      );
      expect({ name, wifExplanationCount: visibleWifExplanations.length }).toEqual({
        name,
        wifExplanationCount:
          authMethod === 'workloadIdentityFederation' && featureEnabled === true ? 1 : 0,
      });
      const visibleProjectFields = projectFields.filter((field: { value: string }) =>
        isVisible(field, authMethod, featureEnabled),
      );
      expect({ name, projectFieldCount: visibleProjectFields.length }).toEqual({
        name,
        projectFieldCount: 1,
      });
      expect({ name, projectRequired: visibleProjectFields[0].required }).toEqual({
        name,
        projectRequired: true,
      });
    });
  });

  it('SOURCE_BIGQUERY WIF UI regexes match the combined schema patterns', () => {
    const accountSchema = getAccountDefinitionSchema('bigquery', 'SOURCE_BIGQUERY', 'sources');
    const uiConfigPath = path.resolve('src/configurations/sources/bigquery/ui-config.json');
    const uiConfig = JSON.parse(fs.readFileSync(uiConfigPath, 'utf-8'));
    const projectFields = uiConfig.uiConfig[0].fields.filter(
      (field: { value: string }) => field.value === 'project',
    );
    const fieldByValue = Object.fromEntries(
      uiConfig.uiConfig[0].fields
        .filter((field: { value: string }) => field.value !== 'project')
        .map((field: { value: string }) => [field.value, field]),
    );
    const wifProperties = accountSchema.combinedSchema.then.properties.options.properties;
    const wifProjectField = projectFields.find(
      (field: { readOnly?: boolean }) => field.readOnly !== true,
    );

    expect(accountSchema.optionsSchema.properties.project.pattern).toBe(
      '^[a-z][a-z0-9.:-]{4,28}[a-z0-9]$',
    );
    expect(accountSchema.combinedSchema.else.properties.options.properties.project.pattern).toBe(
      accountSchema.optionsSchema.properties.project.pattern,
    );
    expect(wifProjectField.regex).toBe(
      accountSchema.combinedSchema.then.properties.options.properties.project.pattern,
    );

    [
      'workloadIdentityProjectNumber',
      'workloadIdentityPoolId',
      'workloadIdentityProviderId',
      'workloadIdentityTargetServiceAccount',
    ].forEach((fieldName) => {
      expect(fieldByValue[fieldName].regex).toBe(wifProperties[fieldName].pattern);
    });
  });

  // sqlconnect-go unmarshals the port into `Port int`, so the integer form is the only
  // one that survives a sync. The string form is a transitional allowance for the
  // rudder-iac fixture; a follow-up PR drops it once rudderlabs/rudder-iac#827 has merged.
  // Either way an out-of-range value is not a port and neither form should accept one.
  it('SOURCE_POSTGRES optionsSchema accepts both port forms and bounds each to 1-65535', () => {
    const accountSchema = getAccountDefinitionSchema('postgres', 'SOURCE_POSTGRES', 'sources');
    const validateOptions = compileAccountSchema(accountSchema.optionsSchema);
    const options = (port: unknown) => ({
      host: 'db.example.internal',
      dbname: 'analytics',
      user: 'rudder',
      sslMode: 'require',
      port,
    });

    expect(validateOptions(options(1))).toBe(true);
    expect(validateOptions(options('1'))).toBe(true);
    expect(validateOptions(options(5432))).toBe(true);
    expect(validateOptions(options('5432'))).toBe(true);
    expect(validateOptions(options(65535))).toBe(true);
    expect(validateOptions(options('65535'))).toBe(true);

    expect(validateOptions(options(0))).toBe(false);
    expect(validateOptions(options('0'))).toBe(false);
    expect(validateOptions(options(65536))).toBe(false);
    expect(validateOptions(options('99999'))).toBe(false);
    expect(validateOptions(options('00001'))).toBe(false);
    expect(validateOptions(options('5432abc'))).toBe(false);
  });

  const redshiftPasswordPayload = () => ({
    options: {
      host: 'examplecluster.abc123.us-east-1.redshift.amazonaws.com',
      port: 5439,
      user: 'rudder',
      dbname: 'analytics',
      sslMode: 'verify-full',
      authenticationType: 'password',
    },
    secret: { password: 'super-secret' },
  });

  const redshiftIamPayload = () => ({
    options: {
      user: 'rudder',
      dbname: 'analytics',
      sslMode: 'verify-full',
      authenticationType: 'iam',
      clusterIdentifier: 'examplecluster',
      region: 'us-east-1',
      roleARN: 'arn:aws:iam::123456789012:role/RudderStackRedshift',
    },
    secret: {},
  });

  it('SOURCE_REDSHIFT account schema is valid against the account schema meta-schema', () => {
    const accountSchema = getAccountDefinitionSchema('redshift', 'SOURCE_REDSHIFT', 'sources');
    const metaSchema = JSON.parse(fs.readFileSync(accountSchemaMetaSchemaPath, 'utf-8'));
    const validateAccountSchema = compileAccountSchema(metaSchema);

    const isValid = validateAccountSchema(accountSchema);
    expect(validateAccountSchema.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
    expect(accountSchema.combinedSchema).toBeDefined();
  });

  it('SOURCE_REDSHIFT combinedSchema accepts the password and iam auth branches', () => {
    const accountSchema = getAccountDefinitionSchema('redshift', 'SOURCE_REDSHIFT', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(validateCombined(redshiftPasswordPayload())).toBe(true);
    expect(validateCombined(redshiftIamPayload())).toBe(true);
  });

  it('SOURCE_REDSHIFT combinedSchema rejects credentials that do not match the auth branch', () => {
    const accountSchema = getAccountDefinitionSchema('redshift', 'SOURCE_REDSHIFT', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    // iam never carries a stored credential; a password here would be silently persisted.
    expect(
      validateCombined({ ...redshiftIamPayload(), secret: { password: 'super-secret' } }),
    ).toBe(false);
    // password auth without a password would produce an unusable connection.
    expect(validateCombined({ ...redshiftPasswordPayload(), secret: {} })).toBe(false);

    // Without the discriminator neither branch is selectable, whichever way it defaults.
    const passwordOptions: Record<string, unknown> = redshiftPasswordPayload().options;
    delete passwordOptions.authenticationType;
    const iamOptions: Record<string, unknown> = redshiftIamPayload().options;
    delete iamOptions.authenticationType;
    expect(
      validateCombined({ options: passwordOptions, secret: { password: 'super-secret' } }),
    ).toBe(false);
    expect(validateCombined({ options: iamOptions, secret: {} })).toBe(false);
  });

  it('SOURCE_REDSHIFT combinedSchema rejects an empty password', () => {
    const accountSchema = getAccountDefinitionSchema('redshift', 'SOURCE_REDSHIFT', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    // config-backend runs `combinedSchema` in place of `secretSchema`, so the non-empty
    // pattern declared there never executes. Without the same pattern here an account
    // stores an empty password, lib/pq drops it from the DSN, and the failure surfaces at
    // sync time rather than at create time.
    expect(validateCombined({ ...redshiftPasswordPayload(), secret: { password: '' } })).toBe(
      false,
    );
  });

  it('SOURCE_REDSHIFT db-config option and secret fields match its schema properties', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'redshift',
      'SOURCE_REDSHIFT',
      'sources',
    );
    const accountSchema = getAccountDefinitionSchema('redshift', 'SOURCE_REDSHIFT', 'sources');

    expect([...accountConfig.config.optionFields].sort()).toEqual(
      Object.keys(accountSchema.optionsSchema.properties).sort(),
    );
    expect([...accountConfig.config.secretFields].sort()).toEqual(
      Object.keys(accountSchema.secretSchema.properties).sort(),
    );
  });

  const databricksPatPayload = () => ({
    options: {
      host: 'dbc-abc12345-6789.cloud.databricks.com',
      port: 443,
      path: '/sql/1.0/warehouses/abcdef1234567890',
      catalog: 'main',
      authenticationType: 'pat',
    },
    secret: { token: 'dapi-super-secret' },
  });

  const databricksOauthPayload = () => ({
    options: {
      host: 'dbc-abc12345-6789.cloud.databricks.com',
      port: 443,
      path: '/sql/1.0/warehouses/abcdef1234567890',
      catalog: 'main',
      authenticationType: 'oauth',
      oauthClientId: 'client-id-123',
    },
    secret: { oauthClientSecret: 'client-secret-456' },
  });

  it('SOURCE_DATABRICKS account schema is valid against the account schema meta-schema', () => {
    const accountSchema = getAccountDefinitionSchema('databricks', 'SOURCE_DATABRICKS', 'sources');
    const metaSchema = JSON.parse(fs.readFileSync(accountSchemaMetaSchemaPath, 'utf-8'));
    const validateAccountSchema = compileAccountSchema(metaSchema);

    const isValid = validateAccountSchema(accountSchema);
    expect(validateAccountSchema.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
    expect(accountSchema.combinedSchema).toBeDefined();
  });

  it('SOURCE_DATABRICKS combinedSchema accepts the pat and oauth auth branches', () => {
    const accountSchema = getAccountDefinitionSchema('databricks', 'SOURCE_DATABRICKS', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(validateCombined(databricksPatPayload())).toBe(true);
    expect(validateCombined(databricksOauthPayload())).toBe(true);
  });

  it('SOURCE_DATABRICKS combinedSchema rejects credentials that do not match the auth branch', () => {
    const accountSchema = getAccountDefinitionSchema('databricks', 'SOURCE_DATABRICKS', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    // oauth must carry the client secret, never a personal access token.
    expect(
      validateCombined({ ...databricksOauthPayload(), secret: { token: 'dapi-super-secret' } }),
    ).toBe(false);
    // pat must carry the token, never an oauth client secret.
    expect(
      validateCombined({
        ...databricksPatPayload(),
        secret: { oauthClientSecret: 'client-secret-456' },
      }),
    ).toBe(false);

    // Without the discriminator neither branch is selectable, whichever way it defaults.
    const patOptions: Record<string, unknown> = databricksPatPayload().options;
    delete patOptions.authenticationType;
    const oauthOptions: Record<string, unknown> = databricksOauthPayload().options;
    delete oauthOptions.authenticationType;
    expect(validateCombined({ options: patOptions, secret: { token: 'dapi-super-secret' } })).toBe(
      false,
    );
    expect(
      validateCombined({
        options: oauthOptions,
        secret: { oauthClientSecret: 'client-secret-456' },
      }),
    ).toBe(false);
  });

  it('SOURCE_DATABRICKS combinedSchema rejects an empty token or client secret', () => {
    const accountSchema = getAccountDefinitionSchema('databricks', 'SOURCE_DATABRICKS', 'sources');
    const validateCombined = compileAccountSchema(accountSchema.combinedSchema);

    expect(validateCombined({ ...databricksPatPayload(), secret: { token: '' } })).toBe(false);
    expect(
      validateCombined({ ...databricksOauthPayload(), secret: { oauthClientSecret: '' } }),
    ).toBe(false);
  });

  it('SOURCE_DATABRICKS db-config option and secret fields match its schema properties', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'databricks',
      'SOURCE_DATABRICKS',
      'sources',
    );
    const accountSchema = getAccountDefinitionSchema('databricks', 'SOURCE_DATABRICKS', 'sources');

    expect([...accountConfig.config.optionFields].sort()).toEqual(
      Object.keys(accountSchema.optionsSchema.properties).sort(),
    );
    expect([...accountConfig.config.secretFields].sort()).toEqual(
      Object.keys(accountSchema.secretSchema.properties).sort(),
    );
  });

  const dataRetentionAccounts = getAccountNames('data-retention');
  dataRetentionAccounts.forEach((account) => {
    const [integration, accountName] = account.split('/');
    it(`${integration}/${accountName} - account definition test`, async () => {
      const accDefConfig = await getAccountDefinitionConfig(
        integration,
        accountName,
        'data-retention',
      );
      await expect(validateAccountDefinitions(accDefConfig)).resolves.toEqual(true);
    });
  });

  const malformedAccountDefConfigs = [
    {
      description: 'missing required properties',
      input: {
        config: {
          optionFields: ['region'],
        },
      },
      expected:
        '[" must have required property \'name\'"," must have required property \'type\'"," must have required property \'category\'"," must have required property \'authenticationType\'"]',
    },
    {
      description: 'invalid category',
      input: {
        name: 'INVALID_ACCOUNT',
        type: 'test',
        category: 'invalid_category',
        authenticationType: 'oauth',
        config: {
          optionFields: ['region'],
          refreshOAuthToken: true,
        },
      },
      expected: '["category must be equal to one of the allowed values"]',
    },
    {
      description: 'invalid authentication type',
      input: {
        name: 'INVALID_ACCOUNT',
        type: 'test',
        category: 'destination',
        authenticationType: 123,
        config: {
          optionFields: ['region'],
          refreshOAuthToken: true,
        },
      },
      expected: '["authenticationType must be string"]',
    },
    {
      description: 'invalid name format',
      input: {
        name: 'invalid-name',
        type: 'test',
        category: 'destination',
        authenticationType: 'oauth',
        config: {
          optionFields: ['region'],
          refreshOAuthToken: true,
        },
      },
      expected: '["name must match pattern \\"^[A-Z0-9_]+$\\""]',
    },
    {
      description: 'invalid optionFields',
      input: {
        name: 'INVALID_ACCOUNT',
        type: 'test',
        category: 'destination',
        authenticationType: 'oauth',
        config: {
          optionFields: [123],
          refreshOAuthToken: true,
        },
      },
      expected: '["config.optionFields.0 must be string"]',
    },
    {
      description: 'displayOptions wrong type',
      input: {
        name: 'INVALID_ACCOUNT',
        type: 'test',
        category: 'destination',
        authenticationType: 'oauth',
        config: {
          optionFields: ['region'],
          refreshOAuthToken: true,
        },
        displayOptions: 42,
      },
      expected: '["displayOptions must be object"]',
    },
    {
      description: 'displayOptions.deprecationLabel wrong type',
      input: {
        name: 'INVALID_ACCOUNT',
        type: 'test',
        category: 'destination',
        authenticationType: 'oauth',
        config: {
          optionFields: ['region'],
          refreshOAuthToken: true,
        },
        displayOptions: { deprecationLabel: 123 },
      },
      expected: '["displayOptions.deprecationLabel must be string"]',
    },
    ...(['deprecationBannerMessage', 'deprecationBannerDescription'] as const).map((field) => ({
      description: `displayOptions.${field} wrong type`,
      input: {
        ...getMinimalAccountDefinition(),
        displayOptions: {
          deprecated: true,
          deprecationLabel: 'Use a supported account.',
          deprecationBannerMessage: 'Replace this account',
          deprecationBannerDescription: 'Switch to a supported account.',
          [field]: 123,
        },
      },
      expected: `["displayOptions.${field} must be string"]`,
    })),
  ];

  it('accepts Salesforce legacy OAuth banner copy without changing the account picker label', async () => {
    const account = await getAccountDefinitionConfig(
      'salesforce_oauth',
      'salesforce_oauth',
      'destinations',
    );
    expect(account.name).toBe('DESTINATION_SALESFORCE_OAUTH');
    expect(account.displayOptions).toEqual({
      deprecated: true,
      deprecationLabel: "Create a new account using the 'OAuth (ECA)' option.",
      deprecationBannerMessage:
        'Action required: Replace your Salesforce OAuth account before 28 Feb 2027',
      deprecationBannerDescription:
        "This destination uses the legacy Salesforce OAuth account type, which is deprecated and can no longer be re-authorized. It is scheduled to be retired on 28 Feb 2027. Use Switch account to connect a new account with the 'OAuth (ECA)' option.",
    });
    await expect(validateAccountDefinitions(account)).resolves.toBe(true);
  });

  describe('Salesforce Bulk Upload OAuth account types', () => {
    const base = 'src/configurations/destinations/salesforce_bulk_upload';
    const v1 = `${base}/accounts/salesforce_bulk_upload_oauth`;
    const v2 = `${base}/accounts/salesforce_bulk_upload_oauth_v2`;

    it('registers both accounts without changing the destination account reference', () => {
      const destination = readJson(`${base}/db-config.json`);
      expect(destination.config.supportedAccountDefinitions.rudderAccountId).toEqual([
        'DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH',
        'DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH_V2',
      ]);
      expect(destination.config.destConfig.defaultConfig).toContain('rudderAccountId');
      expect(readJson(`${base}/schema.json`).configSchema.required).toContain('rudderAccountId');
    });

    it('requires a provider in each consent block without requiring custom-only fields for other providers', () => {
      const schema = readJson(`${base}/schema.json`).configSchema;
      const validate = compileAccountSchemaWithErrorMessages(schema);
      expect(validate({ rudderAccountId: 'account', consentManagement: { warehouse: [{}] } })).toBe(
        false,
      );
      expect(
        validate({
          rudderAccountId: 'account',
          consentManagement: { warehouse: [{ provider: 'oneTrust' }] },
        }),
      ).toBe(true);
      expect(
        validate({
          rudderAccountId: 'account',
          consentManagement: { warehouse: [{ provider: 'custom' }] },
        }),
      ).toBe(false);
    });

    it('deprecates the legacy Connected App without changing its environment values', async () => {
      const definition = readJson(`${v1}/db-config.json`);
      const ui = readJson(`${v1}/ui-config.json`).uiConfig;
      expect(definition.name).toBe('DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH');
      expect(definition.displayOptions).toMatchObject({
        deprecated: true,
        deprecationLabel: expect.stringContaining('OAuth (External Client App)'),
        deprecationBannerMessage: expect.stringContaining('28 Feb 2027'),
        deprecationBannerDescription: expect.stringContaining('Switch account'),
      });
      expect(ui).toMatchObject({ name: 'OAuth (Connected App - Legacy)', recommended: false });
      expect(readJson(`${v1}/schema.json`).optionsSchema.properties.environment.enum).toEqual([
        'production',
        'sandbox',
      ]);
      await expect(validateAccountDefinitions(definition)).resolves.toBe(true);
    });

    it('defines a recommended ECA OAuth account with valid account metadata and UI', async () => {
      const definition = readJson(`${v2}/db-config.json`);
      const ui = readJson(`${v2}/ui-config.json`);
      const schema = readJson(`${v2}/schema.json`);
      expect(definition).toMatchObject({
        name: 'DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH_V2',
        type: 'salesforce_bulk_upload',
        category: 'destination',
        authenticationType: 'oauth',
        config: { optionFields: ['environment'], refreshOAuthToken: true },
      });
      expect(ui.uiConfig).toMatchObject({
        name: 'OAuth (External Client App)',
        isOAuth: true,
        description: expect.stringContaining('External Client App (ECA)'),
        recommended: true,
      });
      await expect(validateAccountDefinitions(definition)).resolves.toBe(true);
      [
        [ui, 'account-ui-config-schema.json'],
        [schema, 'account-schema-schema.json'],
      ].forEach(([config, metaSchema]) => {
        const validate = compileAccountSchema(readJson(`src/schemas/account/${metaSchema}`));
        expect(validate(config)).toBe(true);
        expect(validate.errors).toBeNull();
      });
    });

    it('keeps the ECA environment choices, defaults and validation in sync', () => {
      const field = readJson(`${v2}/ui-config.json`).uiConfig.form.fields[1];
      const option = readJson(`${v2}/schema.json`).optionsSchema.properties.environment;
      const validate = compileAccountSchema(readJson(`${v2}/schema.json`).optionsSchema);
      expect(field).toMatchObject({ component: 'selectField', key: ['options', 'environment'] });
      expect(field.options.map(({ value }: { value: string }) => value)).toEqual(option.enum);
      expect(field.default).toBe(option.default);
      option.enum.forEach((environment: string) => {
        expect(validate({ environment })).toBe(true);
      });
      const defaulted: Record<string, string> = {};
      expect(validate(defaulted)).toBe(true);
      expect(defaulted.environment).toBe(field.default);
      ['production', 'sandbox', 'invalid'].forEach((environment) => {
        expect(validate({ environment })).toBe(false);
      });
    });
  });

  it.each([
    {
      field: 'deprecationBannerMessage',
      displayOptions: {
        deprecated: true,
        deprecationLabel: 'Use a supported account.',
        deprecationBannerDescription: 'Switch to a supported account.',
      },
    },
    {
      field: 'deprecationBannerDescription',
      displayOptions: {
        deprecated: true,
        deprecationLabel: 'Use a supported account.',
        deprecationBannerMessage: 'Replace this account',
      },
    },
  ])('rejects deprecated accounts missing $field', async ({ field, displayOptions }) => {
    await expectValidationError(
      validateAccountDefinitions({ ...getMinimalAccountDefinition(), displayOptions }),
      `must have required property '${field}'`,
      false,
    );
  });

  it.each(['deprecationBannerMessage', 'deprecationBannerDescription'] as const)(
    'rejects deprecated accounts with empty %s',
    async (field) => {
      await expectValidationError(
        validateAccountDefinitions({
          ...getMinimalAccountDefinition(),
          displayOptions: {
            deprecated: true,
            deprecationLabel: 'Use a supported account.',
            deprecationBannerMessage: 'Replace this account',
            deprecationBannerDescription: 'Switch to a supported account.',
            [field]: '',
          },
        }),
        `displayOptions.${field} must NOT have fewer than 1 characters`,
        false,
      );
    },
  );

  it('rejects deprecated accounts missing deprecationLabel', async () => {
    await expectValidationError(
      validateAccountDefinitions({
        ...getMinimalAccountDefinition(),
        displayOptions: {
          deprecated: true,
          deprecationBannerMessage: 'Replace this account',
          deprecationBannerDescription: 'Switch to a supported account.',
        },
      }),
      "must have required property 'deprecationLabel'",
      false,
    );
  });

  it('rejects deprecated accounts with an empty deprecationLabel', async () => {
    await expectValidationError(
      validateAccountDefinitions({
        ...getMinimalAccountDefinition(),
        displayOptions: {
          deprecated: true,
          deprecationLabel: '',
          deprecationBannerMessage: 'Replace this account',
          deprecationBannerDescription: 'Switch to a supported account.',
        },
      }),
      'displayOptions.deprecationLabel must NOT have fewer than 1 characters',
      false,
    );
  });

  it('accepts nondeprecated accounts without deprecation copy', async () => {
    await expect(
      validateAccountDefinitions({
        ...getMinimalAccountDefinition(),
        displayOptions: { deprecated: false },
      }),
    ).resolves.toBe(true);
  });

  it.each(malformedAccountDefConfigs)('$description', async (testCase) => {
    await expect(validateAccountDefinitions(testCase.input)).rejects.toThrow(
      new Error(testCase.expected),
    );
  });

  it('accepts boolean hidden', async () => {
    await expect(validateAccountDefinitions(getMinimalAccountDefinition(true))).resolves.toEqual(
      true,
    );
  });

  it('accepts hidden gate with a single flag and no condition', async () => {
    await expect(
      validateAccountDefinitions(
        getMinimalAccountDefinition({
          gate: {
            flags: [{ name: 'AMP_TEST_FLAG', value: false }],
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('accepts hidden gate with two flags and condition', async () => {
    await expect(
      validateAccountDefinitions(
        getMinimalAccountDefinition({
          gate: {
            flags: [
              { name: 'AMP_TEST_FLAG', value: false },
              { name: 'TEST_BILLING_FEATURE', value: false },
            ],
            condition: 'and',
          },
        }),
      ),
    ).resolves.toEqual(true);
  });

  it('rejects hidden gate with multiple flags and no condition', async () => {
    await expectValidationError(
      validateAccountDefinitions(
        getMinimalAccountDefinition({
          gate: {
            flags: [
              { name: 'AMP_TEST_FLAG', value: false },
              { name: 'TEST_BILLING_FEATURE', value: false },
            ],
          },
        }),
      ),
      "must have required property 'condition'",
      false,
    );
  });

  it('rejects legacy hidden feature flag object', async () => {
    await expectValidationError(
      validateAccountDefinitions(
        getMinimalAccountDefinition({
          featureFlagName: 'AMP_TEST_FLAG',
          featureFlagValue: false,
        }),
      ),
      "must have required property 'gate'",
      false,
    );
  });
});

type ClickHouseFieldCase = {
  id: string;
  field: 'host' | 'name' | 'password';
  input: string;
  verdict: 'pass' | 'fail';
  error?: string;
  configBackendVerdict?: 'pass' | 'fail';
  configBackendErrorPrefix?: string;
};

const CLICKHOUSE_ERROR_TEXT = {
  host: 'Enter a hostname or a dotted-decimal IPv4 address without a scheme, port or path.',
  name: 'Use letters, digits and underscores, start with a letter or underscore, at most 128 characters.',
  password: 'The password cannot contain control characters or start or end with whitespace.',
};

function clickHouseFieldCases(): ClickHouseFieldCase[] {
  return JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, './data/validation/accounts/clickhouse-fields.json'),
      'utf-8',
    ),
  ).cases;
}

// Other repositories copy these files byte for byte, and the LLD requires `\u` escapes above U+00FF.
// An editor that turns an escape into the literal character changes the bytes the copies compare.
function expectAsciiOnly(relativePath: string): void {
  const bytes = fs.readFileSync(path.resolve(__dirname, '..', relativePath));
  expect({ file: relativePath, firstNonAscii: bytes.findIndex((b) => b > 127) }).toEqual({
    file: relativePath,
    firstNonAscii: -1,
  });
}

describe('ClickHouse shared field fixtures', () => {
  it('the fixture file is pure ASCII', () => {
    expectAsciiOnly('test/data/validation/accounts/clickhouse-fields.json');
  });

  const inputsOf = (field: ClickHouseFieldCase['field'], verdict: 'pass' | 'fail') =>
    clickHouseFieldCases()
      .filter((c) => c.field === field && c.verdict === verdict)
      .map((c) => c.input);

  it('every fixture case has a unique id, a known field, a verdict and its rule error text', () => {
    const cases = clickHouseFieldCases();
    const ids = cases.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    cases.forEach((c) => {
      expect(['host', 'name', 'password']).toContain(c.field);
      expect(typeof c.input).toBe('string');
      expect(['pass', 'fail']).toContain(c.verdict);
      if (c.verdict === 'fail') {
        expect({ id: c.id, error: c.error }).toEqual({
          id: c.id,
          error: CLICKHOUSE_ERROR_TEXT[c.field],
        });
      } else {
        expect({ id: c.id, error: c.error }).toEqual({ id: c.id, error: undefined });
      }
      if (c.configBackendVerdict !== undefined) {
        expect({
          id: c.id,
          field: c.field,
          verdict: c.configBackendVerdict,
          prefix: c.configBackendErrorPrefix,
        }).toEqual({
          id: c.id,
          field: 'password',
          verdict: 'fail',
          prefix: 'Configuration contains syntax errors',
        });
      }
    });
  });

  // A deleted case would silently drop its check in every copy, so pin the exact id set.
  it('the fixture holds exactly the 65 spec cases, and P40 to P42 carry the config-backend refusal', () => {
    const idRange = (prefix: string, from: number, to: number) =>
      Array.from(
        { length: to - from + 1 },
        (_, i) => `${prefix}${String(from + i).padStart(2, '0')}`,
      );
    const cases = clickHouseFieldCases();
    expect(cases.map((c) => c.id)).toEqual([
      ...idRange('H', 1, 8),
      ...idRange('H', 20, 34),
      ...idRange('N', 1, 5),
      ...idRange('N', 20, 27),
      ...idRange('P', 1, 9),
      ...idRange('P', 20, 36),
      ...idRange('P', 40, 42),
    ]);
    expect(cases.filter((c) => c.configBackendVerdict !== undefined).map((c) => c.id)).toEqual([
      'P40',
      'P41',
      'P42',
    ]);
  });

  it('the fixture keeps every host and name input the spec names', () => {
    expect(inputsOf('host', 'pass')).toEqual(
      expect.arrayContaining(['127.0.0.1', '10.0.0.5', 'ch.example.com', '1password.com']),
    );
    expect(inputsOf('host', 'fail')).toEqual(
      expect.arrayContaining([
        '1.2.3',
        '0x7f000001',
        '010.0.0.1',
        '256.1.1.1',
        '::1',
        'https://ch.example.com',
        'ch.example.com:8443',
      ]),
    );
    expect(inputsOf('name', 'pass')).toEqual(
      expect.arrayContaining(['analytics', '_scratch', 'Mixed_Case_1', '_rudderstack_ws1']),
    );
    expect(inputsOf('name', 'fail')).toEqual(
      expect.arrayContaining([
        'my-db',
        'analytics.v2',
        '1db',
        'analyst@example.com',
        'a`b',
        'a b',
        '',
        'a'.repeat(129),
      ]),
    );
  });

  it('the fixture keeps every password parity input of catalog LLD section 3.8', () => {
    expect(inputsOf('password', 'pass')).toEqual(
      expect.arrayContaining([
        'p w',
        'p\u00A0w',
        'p\u00E4ssw\u00F6rd',
        'p\u{1F600}w',
        'ab{{cd',
        '{{}}',
        'env.',
      ]),
    );
    expect(inputsOf('password', 'fail')).toEqual(
      expect.arrayContaining([
        '\u00A0pw',
        'pw\u00A0',
        '\u2003pw',
        'pw\u3000',
        '\uFEFFpw',
        ' pw',
        'pw ',
        'p\u0085w',
        'p\u009Fw',
        'p\tw',
        'p\u0000w',
        'p\u007Fw',
      ]),
    );
  });
});

const CLICKHOUSE_GATE = {
  gate: { flags: [{ name: 'AMP_enable-clickhouse-retl-source', value: false }] },
};

// A bare boolean never consults a flag, and config-backend refuses every workspace with `true`.
function expectClickHouseGate(hidden: unknown): void {
  expect(hidden).toEqual(CLICKHOUSE_GATE);
}

describe('SOURCE_CLICKHOUSE account definition', () => {
  const loadAccount = () =>
    getAccountDefinitionConfig('clickhouse', 'SOURCE_CLICKHOUSE', 'sources');

  it('declares a password source account of type clickhouse that passes the account meta-schema', async () => {
    const accountConfig = await loadAccount();
    await expect(validateAccountDefinitions(accountConfig)).resolves.toEqual(true);
    expect(accountConfig).toMatchObject({
      name: 'SOURCE_CLICKHOUSE',
      type: 'clickhouse',
      category: 'source',
      authenticationType: 'password',
    });
  });

  it('has exactly six options and the one secret password, with no CA or transport option', async () => {
    const accountConfig = await loadAccount();
    expect(accountConfig.config.optionFields).toEqual([
      'host',
      'port',
      'database',
      'user',
      'secure',
      'skipVerify',
    ]);
    expect(accountConfig.config.secretFields).toEqual(['password']);
    ['caCertificate', 'protocol', 'nativePort', 'authenticationType'].forEach((field) => {
      expect(accountConfig.config.optionFields).not.toContain(field);
    });
  });

  it('displayOptions.hidden is the creation gate object', async () => {
    const accountConfig = await loadAccount();
    expectClickHouseGate(accountConfig.displayOptions.hidden);
  });

  it('the account meta-schema refuses a legacy feature-flag hidden', async () => {
    const legacy = {
      featureFlagName: 'AMP_enable-clickhouse-retl-source',
      featureFlagValue: false,
    };
    const accountConfig = await loadAccount();
    await expectValidationError(
      validateAccountDefinitions({ ...accountConfig, displayOptions: { hidden: legacy } }),
      "must have required property 'gate'",
      false,
    );
  });
});

const clickHouseOptions = (): Record<string, unknown> => ({
  host: 'ch.example.com',
  port: 8443,
  database: 'analytics',
  user: 'rudder',
  secure: true,
  skipVerify: false,
});

const clickHouseAccountSchema = () =>
  getAccountDefinitionSchema('clickhouse', 'SOURCE_CLICKHOUSE', 'sources');

// Lookaround, \s and \p{} read differently in ECMA-262 and Go RE2 (catalog LLD section 3.3). This is a
// syntax check only: sqlconnect-go runs the shared fixture cases through Go RE2.
// eslint-disable-next-line unicorn/better-regex
const RE2_UNSAFE_PATTERN = /\(\?[=!<]|\\s|\\p\{/;

describe('SOURCE_CLICKHOUSE optionsSchema', () => {
  const validateOptions = () => compileAccountSchema(clickHouseAccountSchema().optionsSchema);
  const validateWithText = () =>
    compileAccountSchemaWithErrorMessages(clickHouseAccountSchema().optionsSchema);
  const messages = (validate: ValidateFunction) => (validate.errors ?? []).map((e) => e.message);

  it('the account schema is valid against the account meta-schema and has no combinedSchema', () => {
    const metaSchema = JSON.parse(
      fs.readFileSync(path.resolve('src/schemas/account/account-schema-schema.json'), 'utf-8'),
    );
    const validateAccountSchema = compileAccountSchema(metaSchema);
    const accountSchema = clickHouseAccountSchema();
    const isValid = validateAccountSchema(accountSchema);
    expect(validateAccountSchema.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
    expect(accountSchema.combinedSchema).toBeUndefined();
    expect(accountSchema.optionsSchema.additionalProperties).toBeUndefined();
  });

  it('optionFields equal the optionsSchema property names', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'clickhouse',
      'SOURCE_CLICKHOUSE',
      'sources',
    );
    expect([...accountConfig.config.optionFields].sort()).toEqual(
      Object.keys(clickHouseAccountSchema().optionsSchema.properties).sort(),
    );
  });

  it('a complete option set passes and omitted port, secure and skipVerify take their defaults', () => {
    const validate = validateOptions();
    expect(validate(clickHouseOptions())).toBe(true);
    const options = clickHouseOptions();
    delete options.port;
    delete options.secure;
    delete options.skipVerify;
    expect(validate(options)).toBe(true);
    expect(options).toMatchObject({ port: 8443, secure: true, skipVerify: false });
  });

  it('port accepts 1, 8123, 8443 and 65535 and rejects 0, 65536, "8443", 1.5 and -1 without coercion', () => {
    const validate = validateOptions();
    [1, 8123, 8443, 65535].forEach((port) => {
      expect({ port, valid: validate({ ...clickHouseOptions(), port }) }).toEqual({
        port,
        valid: true,
      });
    });
    [0, 65536, '8443', 1.5, -1].forEach((port) => {
      const options = { ...clickHouseOptions(), port };
      expect({ port, valid: validate(options) }).toEqual({ port, valid: false });
      expect(options.port).toBe(port);
    });
  });

  it('null option values fail and are not defaulted', () => {
    const validate = validateOptions();
    ['port', 'secure', 'skipVerify'].forEach((key) => {
      const options = { ...clickHouseOptions(), [key]: null };
      expect({ key, valid: validate(options) }).toEqual({ key, valid: false });
      expect(options[key]).toBeNull();
    });
  });

  it('each missing required option fails with the AJV required message', () => {
    const validate = validateWithText();
    ['host', 'database', 'user'].forEach((key) => {
      const options = clickHouseOptions();
      delete options[key];
      expect(validate(options)).toBe(false);
      expect(messages(validate)).toEqual([`must have required property '${key}'`]);
    });
  });

  it('secure is const true and skipVerify is const false; non-boolean TLS values fail', () => {
    const validate = validateOptions();
    const schema = clickHouseAccountSchema().optionsSchema;
    expect(schema.required).not.toContain('secure');
    expect(schema.properties.secure).toEqual({ type: 'boolean', const: true, default: true });
    expect(schema.properties.skipVerify).toEqual({ type: 'boolean', const: false, default: false });
    expect(validate({ ...clickHouseOptions(), secure: false })).toBe(false);
    expect(validate({ ...clickHouseOptions(), skipVerify: true })).toBe(false);
    ['secure', 'skipVerify'].forEach((key) => {
      ['true', 'false', 0, 1].forEach((value) => {
        expect({ key, value, valid: validate({ ...clickHouseOptions(), [key]: value }) }).toEqual({
          key,
          value,
          valid: false,
        });
      });
    });
  });

  it('host cases from the shared fixture file', () => {
    const validate = validateWithText();
    clickHouseFieldCases()
      .filter((c) => c.field === 'host')
      .forEach((c) => {
        const valid = validate({ ...clickHouseOptions(), host: c.input });
        expect({ id: c.id, verdict: valid ? 'pass' : 'fail' }).toEqual({
          id: c.id,
          verdict: c.verdict,
        });
        if (!valid)
          expect({ id: c.id, messages: messages(validate) }).toEqual({
            id: c.id,
            messages: [c.error],
          });
      });
  });

  it('name cases apply to database and user with one error text', () => {
    const validate = validateWithText();
    clickHouseFieldCases()
      .filter((c) => c.field === 'name')
      .forEach((c) => {
        ['database', 'user'].forEach((key) => {
          const valid = validate({ ...clickHouseOptions(), [key]: c.input });
          expect({ id: c.id, key, verdict: valid ? 'pass' : 'fail' }).toEqual({
            id: c.id,
            key,
            verdict: c.verdict,
          });
          if (!valid) {
            expect({ id: c.id, key, messages: messages(validate) }).toEqual({
              id: c.id,
              key,
              messages: [c.error],
            });
          }
        });
      });
  });

  it('requires only host, database and user, without a working database option', () => {
    const schema = clickHouseAccountSchema().optionsSchema;
    expect(schema.required).toEqual(['host', 'database', 'user']);
    expect(Object.keys(schema.properties)).toEqual([
      'host',
      'port',
      'database',
      'user',
      'secure',
      'skipVerify',
    ]);
    const validate = validateOptions();
    const options = clickHouseOptions();
    expect(validate(options)).toBe(true);
    expect(options).not.toHaveProperty('rudderSchema');
  });

  it('accepts and preserves a rudderSchema credential override without declaring a form option', () => {
    const validate = validateOptions();
    const options = { ...clickHouseOptions(), rudderSchema: 'custom_rudder' };
    expect(validate(options)).toBe(true);
    expect(options.rudderSchema).toBe('custom_rudder');
    expect(clickHouseAccountSchema().optionsSchema.properties.rudderSchema).toBeUndefined();
  });

  it('the options schema accepts and keeps undeclared options; the config-backend guard refuses them', () => {
    const validate = validateOptions();
    const options = {
      ...clickHouseOptions(),
      protocol: 'http',
      nativePort: 9440,
      caCertificate: 'x',
    };
    expect(validate(options)).toBe(true);
    expect(options).toMatchObject({ protocol: 'http', nativePort: 9440, caCertificate: 'x' });
  });

  it('option patterns use no lookaround, \\s or \\p{}, and host keeps maxLength 253', () => {
    const { properties } = clickHouseAccountSchema().optionsSchema;
    ['host', 'database', 'user'].forEach((key) => {
      expect({ key, unsafe: RE2_UNSAFE_PATTERN.test(properties[key].pattern) }).toEqual({
        key,
        unsafe: false,
      });
    });
    expect(properties.host.maxLength).toBe(253);
    expect(properties.database.pattern).toBe('^[A-Za-z_][A-Za-z0-9_]{0,127}$');
    expect(properties.user.pattern).toBe(properties.database.pattern);
  });
});

describe('SOURCE_CLICKHOUSE secretSchema', () => {
  const validateSecret = () =>
    compileAccountSchemaWithErrorMessages(clickHouseAccountSchema().secretSchema);

  it('secretFields equal the secretSchema property names', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'clickhouse',
      'SOURCE_CLICKHOUSE',
      'sources',
    );
    expect(accountConfig.config.secretFields).toEqual(
      Object.keys(clickHouseAccountSchema().secretSchema.properties),
    );
  });

  it('password cases from the shared fixture file', () => {
    const validate = validateSecret();
    clickHouseFieldCases()
      .filter((c) => c.field === 'password')
      .forEach((c) => {
        const valid = validate({ password: c.input });
        expect({ id: c.id, verdict: valid ? 'pass' : 'fail' }).toEqual({
          id: c.id,
          verdict: c.verdict,
        });
        if (!valid) {
          expect({ id: c.id, messages: (validate.errors ?? []).map((e) => e.message) }).toEqual({
            id: c.id,
            messages: [c.error],
          });
        }
      });
  });

  it('an absent, empty or non-string password fails', () => {
    const validate = validateSecret();
    expect(validate({})).toBe(false);
    expect((validate.errors ?? []).map((e) => e.message)).toEqual([
      "must have required property 'password'",
    ]);
    [{ password: '' }, { password: 5 }, { password: null }].forEach((secret) => {
      expect({ secret, valid: validate(secret) }).toEqual({ secret, valid: false });
    });
  });

  it('the password is never trimmed by validation', () => {
    const validate = validateSecret();
    const secret = { password: 'p w' };
    expect(validate(secret)).toBe(true);
    expect(secret.password).toBe('p w');
  });

  it('the secret schema accepts and keeps an undeclared secret; the config-backend guard refuses it', () => {
    const validate = validateSecret();
    const secret = { password: 'secret', unexpected: 1 };
    expect(validate(secret)).toBe(true);
    expect(secret.unexpected).toBe(1);
    expect(clickHouseAccountSchema().secretSchema.additionalProperties).toBeUndefined();
  });

  it('schema.json is pure ASCII, so the password escapes survive', () => {
    expectAsciiOnly('src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json');
  });

  it('the password pattern uses no lookaround, \\s or \\p{}', () => {
    expect(
      RE2_UNSAFE_PATTERN.test(clickHouseAccountSchema().secretSchema.properties.password.pattern),
    ).toBe(false);
  });
});

describe('clickhouse source definition', () => {
  const loadSource = async () => (await getSourceDefinitionConfig('clickhouse')).default;

  it('links SOURCE_CLICKHOUSE and declares mirror as the only sync behaviour', async () => {
    const srcDefConfig = await loadSource();
    await expect(validateSourceDefinitions(srcDefConfig)).resolves.toEqual(true);
    expect(srcDefConfig).toMatchObject({
      name: 'clickhouse',
      category: 'warehouse',
      type: 'warehouse',
      displayName: 'ClickHouse',
    });
    expect(srcDefConfig.config.supportedAccountDefinitions.rudderAccountId).toEqual([
      'SOURCE_CLICKHOUSE',
    ]);
    expect(srcDefConfig.options).toMatchObject({
      syncBehaviours: ['mirror'],
      supportsSyncSettings: true,
      isCredentialsValidationSupported: true,
      isSqlModelSupported: false,
      isAudienceSupported: false,
      isDataGraphSupported: false,
      icon: 'clickhouse',
    });
  });

  it('options.hidden is the creation gate object', async () => {
    expectClickHouseGate((await loadSource()).options.hidden);
  });

  it('validateSourceDefinitions refuses a legacy feature-flag hidden on clickhouse', async () => {
    const srcDefConfig = await loadSource();
    await expectValidationError(
      validateSourceDefinitions({
        ...srcDefConfig,
        options: {
          ...srcDefConfig.options,
          hidden: { featureFlagName: 'AMP_enable-clickhouse-retl-source', featureFlagValue: false },
        },
      }),
      "must have required property 'gate'",
      false,
    );
  });
});

describe('clickhouse source compatibility fixtures', () => {
  it('the fixture file holds the eleven catalog entries plus the nested config refusal, and every refusal carries an err array', () => {
    const entries = getIntegrationData('clickhouse', 'sources');
    expect(entries.map((e) => e.testTitle)).toEqual([
      'Account reference only',
      'Account reference with non-secret connection fields',
      'Inline config with password',
      'Inline config without password',
      'Inline config with empty password',
      'Account reference with password',
      'Account reference with empty password',
      'Empty account reference',
      'Account reference of 101 characters',
      'Numeric account reference',
      'Account reference with an extra non-secret field',
      'Account reference with a nested config object',
    ]);
    entries
      .filter((e) => e.result === false)
      .forEach((e) =>
        expect({ title: e.testTitle, hasErr: Array.isArray(e.err) }).toEqual({
          title: e.testTitle,
          hasErr: true,
        }),
      );
  });
});

describe('clickhouse ui-config', () => {
  const PORT_REGEX =
    '^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$';
  const loadUiConfig = () =>
    JSON.parse(
      fs.readFileSync(
        path.resolve('src/configurations/sources/clickhouse/ui-config.json'),
        'utf-8',
      ),
    ).uiConfig[0];
  const field = (value: string) =>
    loadUiConfig().fields.find((f: { value: string }) => f.value === value);

  it('ui-config.json is pure ASCII, so the password regex escapes survive', () => {
    expectAsciiOnly('src/configurations/sources/clickhouse/ui-config.json');
  });

  it('renders the five account inputs in order and no working database, TLS, dbname or CA input', () => {
    expect(loadUiConfig().fields.map((f: { value: string }) => f.value)).toEqual([
      'host',
      'port',
      'database',
      'user',
      'password',
    ]);
  });

  it('ui-config string field regexes equal the account schema patterns', () => {
    const { optionsSchema, secretSchema } = clickHouseAccountSchema();
    ['host', 'database', 'user'].forEach((key) => {
      expect({ key, regex: field(key).regex }).toEqual({
        key,
        regex: optionsSchema.properties[key].pattern,
      });
    });
    expect(field('password').regex).toBe(secretSchema.properties.password.pattern);
  });

  it('ui-config port regex accepts 1 to 65535 only', () => {
    expect(field('port').regex).toBe(PORT_REGEX);
    const port = new RegExp(field('port').regex);
    [
      '1',
      '443',
      '8123',
      '8443',
      '9999',
      '10000',
      '59999',
      '64999',
      '65499',
      '65529',
      '65535',
    ].forEach((v) => expect({ v, ok: port.test(v) }).toEqual({ v, ok: true }));
    ['', '0', '00001', '65536', '70000', '99999', '8443a', '-1', '1.5'].forEach((v) =>
      expect({ v, ok: port.test(v) }).toEqual({ v, ok: false }),
    );
    // A number, not a string: TextInputField sends `field.default` unchanged on mount (textInput.tsx:84),
    // and the account schema port is an integer.
    expect(field('port')).toMatchObject({
      inputFieldType: 'number',
      required: true,
      default: 8443,
    });
    expect(field('port').regexErrorMessage).toBe('Enter an integer from 1 to 65535');
  });

  // Catalog LLD section 3.5: the form shows a short text; the account schema errorMessage has the full rule.
  it('the host regexErrorMessage is under eight words with no final full stop', () => {
    const message: string = field('host').regexErrorMessage;
    expect(message.split(' ').length).toBeLessThan(8);
    expect(message.endsWith('.')).toBe(false);
  });

  it('the name field hint states the leading-digit rule the regex enforces', () => {
    ['database', 'user'].forEach((key) => {
      expect({ key, refused: !new RegExp(field(key).regex).test('2024_events') }).toEqual({
        key,
        refused: true,
      });
      expect({ key, message: field(key).regexErrorMessage }).toEqual({
        key,
        message: 'Letters, digits, underscores; no leading digit',
      });
    });
  });

  it('every regex has a regexErrorMessage, and required flags match the account schema', () => {
    const { optionsSchema, secretSchema } = clickHouseAccountSchema();
    const requiredFields = new Set([...optionsSchema.required, ...secretSchema.required]);
    // The form sends its port default on mount; an API client may omit port and use the schema default.
    expect(optionsSchema.required).not.toContain('port');
    expect(optionsSchema.properties.port.default).toBe(8443);
    expect(field('port')).toMatchObject({ required: true, default: 8443 });
    expect([...requiredFields].sort()).toEqual(
      loadUiConfig()
        .fields.filter(
          (f: { value: string; required?: boolean }) => f.required && f.value !== 'port',
        )
        .map((f: { value: string }) => f.value)
        .sort(),
    );
    loadUiConfig().fields.forEach(
      (f: { value: string; regex?: string; regexErrorMessage?: string; required?: boolean }) => {
        expect({ value: f.value, hasMessage: typeof f.regexErrorMessage === 'string' }).toEqual({
          value: f.value,
          hasMessage: true,
        });
        expect({ value: f.value, required: f.required }).toEqual({
          value: f.value,
          required: requiredFields.has(f.value) || f.value === 'port',
        });
      },
    );
  });

  it('keeps the account summary, secret and doc link contract', () => {
    const ui = loadUiConfig();
    expect(ui.schemaAlias).toBe('Database');
    expect(ui.nameField).toBe('user');
    expect(ui.secretFields).toEqual(['password']);
    expect(field('password')).toMatchObject({ secret: true, inputFieldType: 'password' });
    expect(field('password').trim).toBeUndefined();
    expect(Object.keys(ui.docLinks).sort()).toEqual([
      'grantPermissions',
      'jsonMapperUseInstructions',
      'setupInstructions',
      'verifyingCredentials',
    ]);
    expect(ui.docLinks.setupInstructions).toBe(
      'https://docs.rudderstack.com/reverse-etl/clickhouse',
    );
    expect(ui.docLinks.jsonMapperUseInstructions).toBe(
      'https://docs.rudderstack.com/reverse-etl/clickhouse/#specifying-the-data-to-import',
    );
  });
});

describe('HS_AUDIENCE destination definition', () => {
  // Read from disk: validateDestinationDefinitions uses AJV useDefaults and mutates imported
  // modules (e.g. supportsBlankAudienceCreation), so a second validation of the cached import fails.
  const loadDestination = () =>
    JSON.parse(
      fs.readFileSync(
        path.resolve('src/configurations/destinations/hs_audience/db-config.json'),
        'utf-8',
      ),
    );

  it('declares HubSpot Audience capabilities, account reference, and accessToken secrets', async () => {
    const destDefConfig = loadDestination();
    await expect(validateDestinationDefinitions(destDefConfig)).resolves.toEqual(true);
    expect(destDefConfig).toMatchObject({
      name: 'HS_AUDIENCE',
      displayName: 'HubSpot Audience',
      version: '1.0',
    });
    expect(destDefConfig.config).toMatchObject({
      supportedAccountDefinitions: {
        rudderAccountId: ['DESTINATION_HS_AUDIENCE_API_KEY'],
      },
      syncBehaviours: ['mirror'],
      supportsVisualMapperV2: true,
      isAudienceSupported: true,
      transformAtV1: 'router',
      supportedSourceTypes: ['warehouse'],
      supportedMessageTypes: { cloud: ['record'] },
      supportedConnectionModes: { warehouse: ['cloud'] },
      destConfig: {
        defaultConfig: ['rudderAccountId', 'accessToken'],
        warehouse: ['connectionMode'],
      },
      secretKeys: ['accessToken'],
    });
    expect(destDefConfig.options).toMatchObject({
      isBeta: false,
      icon: 'hubspot',
    });
  });

  it('is available to every workspace: options.hidden carries no creation gate (ACT2-1537)', () => {
    expect(loadDestination().options.hidden).toBeUndefined();
  });
});

describe('DESTINATION_HS_AUDIENCE_API_KEY account definition', () => {
  const loadAccount = () =>
    JSON.parse(
      fs.readFileSync(
        path.resolve(
          'src/configurations/destinations/hs_audience/accounts/hs_audience_api_key/db-config.json',
        ),
        'utf-8',
      ),
    );

  it('declares an api_key destination account that passes the account meta-schema', async () => {
    const accountConfig = loadAccount();
    await expect(validateAccountDefinitions(accountConfig)).resolves.toEqual(true);
    expect(accountConfig).toMatchObject({
      name: 'DESTINATION_HS_AUDIENCE_API_KEY',
      type: 'hs_audience',
      category: 'destination',
      authenticationType: 'api_key',
    });
  });

  it('has accessToken as the only secret and no option fields', () => {
    const accountConfig = loadAccount();
    expect(accountConfig.config.secretFields).toEqual(['accessToken']);
    expect(accountConfig.config.optionFields).toEqual([]);
  });

  it('has no displayOptions.hidden gate so Lookout can offer the account while the destination stays Flagsmith-gated', () => {
    const accountConfig = loadAccount();
    expect(accountConfig.displayOptions?.hidden).toBeUndefined();
  });
});

const hsAudienceAccountSchema = () =>
  getAccountDefinitionSchema('hs_audience', 'hs_audience_api_key', 'destinations');

describe('DESTINATION_HS_AUDIENCE_API_KEY secretSchema', () => {
  const validateSecret = () =>
    compileAccountSchemaWithErrorMessages(hsAudienceAccountSchema().secretSchema);
  const messages = (validate: ValidateFunction) => (validate.errors ?? []).map((e) => e.message);

  it('accepts a synthetic Service Key and a legacy private-app token shape', () => {
    const validate = validateSecret();
    expect(validate({ accessToken: 'synthetic-service-key' })).toBe(true);
    expect(validate({ accessToken: 'pat-synthetic-existing-token' })).toBe(true);
  });

  it('accepts a 500-character Service Key and rejects a longer one', () => {
    const validate = validateSecret();
    expect(validate({ accessToken: 'a'.repeat(500) })).toBe(true);
    expect(validate({ accessToken: 'a'.repeat(501) })).toBe(false);
    expect(messages(validate)).toEqual(['Enter a HubSpot Service Key']);
  });

  it('rejects missing, empty, whitespace-only, and non-string accessToken values', () => {
    const validate = validateSecret();
    expect(validate({})).toBe(false);
    expect(messages(validate)).toEqual(["must have required property 'accessToken'"]);
    expect(validate({ accessToken: '' })).toBe(false);
    expect(messages(validate)).toEqual(['Enter a HubSpot Service Key']);
    expect(validate({ accessToken: '   ' })).toBe(false);
    expect(messages(validate)).toEqual(['Enter a HubSpot Service Key']);
    expect(validate({ accessToken: 123 })).toBe(false);
    expect(messages(validate)).toEqual(['must be string']);
  });
});

describe('DESTINATION_HS_AUDIENCE_API_KEY optionsSchema', () => {
  it('accepts an empty options object and has no combinedSchema', () => {
    const accountSchema = hsAudienceAccountSchema();
    expect(accountSchema.combinedSchema).toBeUndefined();
    const validate = compileAccountSchema(accountSchema.optionsSchema);
    expect(validate({})).toBe(true);
  });
});

describe('hs_audience account ui-config', () => {
  const loadUiConfig = () =>
    JSON.parse(
      fs.readFileSync(
        path.resolve(
          'src/configurations/destinations/hs_audience/accounts/hs_audience_api_key/ui-config.json',
        ),
        'utf-8',
      ),
    ).uiConfig;

  it('puts the account name first and the accessToken credential second as a secret', () => {
    const fields = loadUiConfig().form.fields;
    expect(fields.map((f: { key: unknown }) => f.key)).toEqual([
      'name',
      ['options', 'accessToken'],
    ]);
    expect(fields[1]).toMatchObject({
      key: ['options', 'accessToken'],
      secret: true,
      component: 'textField',
    });
    expect(loadUiConfig().icon).toBe('key');
  });
});

describe('hs_audience destination ui-config', () => {
  const loadUiConfig = () =>
    JSON.parse(
      fs.readFileSync(
        path.resolve('src/configurations/destinations/hs_audience/ui-config.json'),
        'utf-8',
      ),
    ).uiConfig;

  it('exposes only HubSpot account management and connection mode, with no OAuth hash or list controls', () => {
    const ui = loadUiConfig();
    const serialized = JSON.stringify(ui);
    expect(ui.baseTemplate[0].sections[0].groups[0].fields).toEqual([
      {
        type: 'accountManagementInput',
        label: 'HubSpot account',
        configKey: 'rudderAccountId',
      },
    ]);
    expect(ui.sdkTemplate).toEqual({
      title: 'SDK settings',
      note: 'not visible in the ui',
      fields: [],
    });
    [
      'audienceId',
      'identifierMappings',
      'hash',
      'oauth',
      'createList',
      'accessToken',
      'redirectGroups',
    ].forEach((forbidden) => {
      expect({ key: forbidden, present: serialized.includes(forbidden) }).toEqual({
        key: forbidden,
        present: false,
      });
    });
  });
});

const MARKETO_AUDIENCE_DIR = 'src/configurations/destinations/marketo_audience';
const MARKETO_AUDIENCE_ACCOUNT_DIR = `${MARKETO_AUDIENCE_DIR}/accounts/marketo_audience_api_key`;
const MARKETO_AUDIENCE_GATE = {
  gate: { flags: [{ name: 'AMP_enable-marketo-audience-destination', value: false }] },
};

// Read from disk: the definition validators run AJV with useDefaults and mutate what they are
// given, so a cached import would carry defaults into the next assertion.

const loadMarketoAudienceAccount = () => readJson(`${MARKETO_AUDIENCE_ACCOUNT_DIR}/db-config.json`);

const marketoAudienceAccountSchema = () =>
  getAccountDefinitionSchema('marketo_audience', 'marketo_audience_api_key', 'destinations');

const ajvMessages = (validate: ValidateFunction) => (validate.errors ?? []).map((e) => e.message);

describe('MARKETO_AUDIENCE destination definition', () => {
  const loadDestination = () => readJson(`${MARKETO_AUDIENCE_DIR}/db-config.json`);

  it('declares a warehouse-only VDM V2 mirror audience destination behind the release gate', async () => {
    await expect(validateDestinationDefinitions(loadDestination())).resolves.toEqual(true);
    const destDefConfig = loadDestination();
    expect(destDefConfig).toMatchObject({
      name: 'MARKETO_AUDIENCE',
      displayName: 'Marketo Audience',
      version: '1.0',
    });
    expect(destDefConfig.config).toMatchObject({
      supportedAccountDefinitions: {
        rudderAccountId: ['DESTINATION_MARKETO_AUDIENCE_API_KEY'],
      },
      syncBehaviours: ['mirror'],
      supportsVisualMapperV2: true,
      isAudienceSupported: true,
      transformAtV1: 'router',
      supportedSourceTypes: ['warehouse'],
      supportedMessageTypes: { cloud: ['record'] },
      supportedConnectionModes: { warehouse: ['cloud'] },
    });
    expect(destDefConfig.options).toEqual({
      isBeta: true,
      hidden: MARKETO_AUDIENCE_GATE,
      icon: 'marketo',
    });
  });

  it('lists every account field in defaultConfig and every account secret in secretKeys', () => {
    const { config } = loadDestination();
    const account = loadMarketoAudienceAccount();
    expect(config.destConfig).toEqual({
      defaultConfig: ['rudderAccountId', 'accountId', 'clientId', 'clientSecret'],
      warehouse: ['connectionMode'],
    });
    expect(config.secretKeys).toEqual(['clientId', 'clientSecret']);
    expect(config.destConfig.defaultConfig).toEqual(
      expect.arrayContaining([...account.config.optionFields, ...account.config.secretFields]),
    );
    expect(config.secretKeys).toEqual(expect.arrayContaining(account.config.secretFields));
  });
});

describe('DESTINATION_MARKETO_AUDIENCE_API_KEY account definition', () => {
  it('passes the account meta-schema', async () => {
    await expect(validateAccountDefinitions(loadMarketoAudienceAccount())).resolves.toEqual(true);
  });

  it('is an api_key account with the Munchkin ID as an option and the client credentials as secrets', () => {
    expect(loadMarketoAudienceAccount()).toEqual({
      name: 'DESTINATION_MARKETO_AUDIENCE_API_KEY',
      type: 'marketo_audience',
      category: 'destination',
      authenticationType: 'api_key',
      config: { optionFields: ['accountId'], secretFields: ['clientId', 'clientSecret'] },
    });
  });

  it('has no displayOptions.hidden gate so Lookout can offer the account while the destination stays Flagsmith-gated', () => {
    expect(loadMarketoAudienceAccount().displayOptions?.hidden).toBeUndefined();
  });
});

describe('DESTINATION_MARKETO_AUDIENCE_API_KEY account schema', () => {
  it('is valid against the account schema meta-schema and has no combinedSchema', () => {
    const validateAccountSchema = compileAccountSchema(
      readJson('src/schemas/account/account-schema-schema.json'),
    );
    const accountSchema = marketoAudienceAccountSchema();
    const isValid = validateAccountSchema(accountSchema);
    expect(validateAccountSchema.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
    expect(accountSchema.combinedSchema).toBeUndefined();
  });

  it('declares exactly the account optionFields and secretFields', () => {
    const { optionsSchema, secretSchema } = marketoAudienceAccountSchema();
    const { config } = loadMarketoAudienceAccount();
    expect(Object.keys(optionsSchema.properties)).toEqual(config.optionFields);
    expect(optionsSchema.required).toEqual(config.optionFields);
    expect(Object.keys(secretSchema.properties)).toEqual(config.secretFields);
    expect(secretSchema.required).toEqual(config.secretFields);
  });
});

describe('DESTINATION_MARKETO_AUDIENCE_API_KEY optionsSchema', () => {
  const validateOptions = () =>
    compileAccountSchemaWithErrorMessages(marketoAudienceAccountSchema().optionsSchema);
  const MUNCHKIN_ID_MESSAGE = 'Enter a Munchkin ID such as 123-ABC-456';

  it('accepts a Munchkin ID of three groups of three letters or digits', () => {
    const validate = validateOptions();
    ['123-ABC-456', 'abc-def-ghi', '000-000-000', 'A1b-2Cd-3eF'].forEach((accountId) => {
      expect({ accountId, valid: validate({ accountId }) }).toEqual({ accountId, valid: true });
    });
  });

  it('rejects any accountId that would change the host the token request is sent to', () => {
    const validate = validateOptions();
    [
      '',
      '123ABC456',
      '12-ABC-456',
      '123-ABC-4567',
      '123-ABC-456-789',
      '123_ABC_456',
      ' 123-ABC-456',
      '123-ABC-456 ',
      '123-ABC-456\n',
      '123-ABC-456.mktorest.com',
      'https://123-ABC-456.mktorest.com',
      '123-ABC-456@attacker.example',
      'attacker.example/123-ABC-456',
      'attacker.example#123-ABC-456',
    ].forEach((accountId) => {
      expect({ accountId, valid: validate({ accountId }) }).toEqual({ accountId, valid: false });
      expect({ accountId, messages: ajvMessages(validate) }).toEqual({
        accountId,
        messages: [MUNCHKIN_ID_MESSAGE],
      });
    });
  });

  it('requires accountId and rejects a non-string value', () => {
    const validate = validateOptions();
    expect(validate({})).toBe(false);
    expect(ajvMessages(validate)).toEqual(["must have required property 'accountId'"]);
    expect(validate({ accountId: 123 })).toBe(false);
    expect(ajvMessages(validate)).toEqual(['must be string']);
  });
});

describe('DESTINATION_MARKETO_AUDIENCE_API_KEY secretSchema', () => {
  const validateSecret = () =>
    compileAccountSchemaWithErrorMessages(marketoAudienceAccountSchema().secretSchema);
  const CLIENT_ID_MESSAGE = 'Enter a client ID of up to 100 characters';
  const CLIENT_SECRET_MESSAGE = 'Enter a client secret of up to 500 characters';

  it('accepts a client ID of up to 100 characters and a client secret of up to 500', () => {
    const validate = validateSecret();
    expect(validate({ clientId: 'synthetic-client-id', clientSecret: 'synthetic-secret' })).toBe(
      true,
    );
    expect(validate({ clientId: 'a'.repeat(100), clientSecret: 'b'.repeat(500) })).toBe(true);
  });

  it('rejects an empty or over-long client ID with the length message', () => {
    const validate = validateSecret();
    ['', 'a'.repeat(101)].forEach((clientId) => {
      expect(validate({ clientId, clientSecret: 'synthetic-secret' })).toBe(false);
      expect(ajvMessages(validate)).toEqual([CLIENT_ID_MESSAGE]);
    });
  });

  it('rejects an empty or over-long client secret with the length message', () => {
    const validate = validateSecret();
    ['', 'b'.repeat(501)].forEach((clientSecret) => {
      expect(validate({ clientId: 'synthetic-client-id', clientSecret })).toBe(false);
      expect(ajvMessages(validate)).toEqual([CLIENT_SECRET_MESSAGE]);
    });
  });

  it('requires clientId and clientSecret and rejects non-string values', () => {
    const validate = validateSecret();
    expect(validate({})).toBe(false);
    expect(ajvMessages(validate)).toEqual([
      "must have required property 'clientId'",
      "must have required property 'clientSecret'",
    ]);
    expect(validate({ clientId: 1, clientSecret: 2 })).toBe(false);
    expect(ajvMessages(validate)).toEqual(['must be string', 'must be string']);
  });
});

describe('marketo_audience account ui-config', () => {
  const loadUiConfig = () => readJson(`${MARKETO_AUDIENCE_ACCOUNT_DIR}/ui-config.json`);

  it('is valid against the account ui-config meta-schema', () => {
    const validate = compileAccountSchema(
      readJson('src/schemas/account/account-ui-config-schema.json'),
    );
    const isValid = validate(loadUiConfig());
    expect(validate.errors ?? []).toEqual([]);
    expect(isValid).toBe(true);
  });

  it('asks for the account name, Munchkin ID, client ID and client secret, with only the client credentials secret', () => {
    const { uiConfig } = loadUiConfig();
    expect(uiConfig).toMatchObject({
      name: 'API Key',
      icon: 'key',
      form: { title: 'Connect your Marketo account' },
    });
    expect(
      uiConfig.form.fields.map((f: { label: string; key: unknown; secret?: boolean }) => ({
        label: f.label,
        key: f.key,
        secret: f.secret ?? false,
      })),
    ).toEqual([
      { label: 'Account name', key: 'name', secret: false },
      { label: 'Munchkin Account ID', key: ['options', 'accountId'], secret: false },
      { label: 'Client ID', key: ['options', 'clientId'], secret: true },
      { label: 'Client Secret', key: ['options', 'clientSecret'], secret: true },
    ]);
  });

  it('tells the customer where to find the Munchkin ID', () => {
    const munchkinField = loadUiConfig().uiConfig.form.fields[1];
    expect(munchkinField.note).toContain('Admin › Web Services');
  });
});

describe('marketo_audience destination ui-config', () => {
  const loadUiConfig = () => readJson(`${MARKETO_AUDIENCE_DIR}/ui-config.json`).uiConfig;
  const collectConfigKeys = (node: unknown): string[] => {
    if (Array.isArray(node)) return node.flatMap(collectConfigKeys);
    if (node && typeof node === 'object') {
      return Object.entries(node).flatMap(([key, value]) =>
        key === 'configKey' && typeof value === 'string' ? [value] : collectConfigKeys(value),
      );
    }
    return [];
  };

  it('opens with the Marketo account picker and configures nothing else', () => {
    const ui = loadUiConfig();
    expect(ui.baseTemplate[0].sections[0].groups[0].fields[0]).toEqual({
      type: 'accountManagementInput',
      label: 'Marketo account',
      configKey: 'rudderAccountId',
    });
    expect(collectConfigKeys(ui)).toEqual(['rudderAccountId']);
    expect(ui.redirectGroups).toBeUndefined();
  });

  it('keeps the empty sdkTemplate that form builder v2 requires', () => {
    expect(loadUiConfig().sdkTemplate).toEqual({
      title: 'SDK settings',
      note: 'not visible in the ui',
      fields: [],
    });
  });
});

describe('DESTINATION_BRAZE_AUDIENCE_API_KEY trackEndpoint', () => {
  const accountDir =
    'src/configurations/destinations/braze_audience/accounts/braze_audience_api_key';
  const accountSchema = () =>
    getAccountDefinitionSchema('braze_audience', 'braze_audience_api_key', 'destinations');
  const loadJson = (file: string) =>
    JSON.parse(fs.readFileSync(path.resolve(accountDir, file), 'utf-8'));

  it('db-config option and secret fields match its schema properties', () => {
    const accountConfig = loadJson('db-config.json');
    expect([...accountConfig.config.optionFields].sort()).toEqual(
      Object.keys(accountSchema().optionsSchema.properties).sort(),
    );
    expect([...accountConfig.config.secretFields].sort()).toEqual(
      Object.keys(accountSchema().secretSchema.properties).sort(),
    );
  });

  it('leaves trackEndpoint unset on an account saved before the option existed', () => {
    // config-backend validates account options with useDefaults and persists the result, so a
    // schema default here would rewrite pre-existing bulk accounts to the new default on their
    // next edit. Absent means bulk to the transformer; only the UI form supplies `standard`.
    const options: Record<string, unknown> = { dataCenter: 'US-03' };
    expect(compileAccountSchema(accountSchema().optionsSchema)(options)).toBe(true);
    expect(options).toEqual({ dataCenter: 'US-03' });
  });

  it('accepts standard and bulk and rejects anything else', () => {
    const validate = compileAccountSchema(accountSchema().optionsSchema);
    expect(validate({ dataCenter: 'US-01', trackEndpoint: 'standard' })).toBe(true);
    expect(validate({ dataCenter: 'US-01', trackEndpoint: 'bulk' })).toBe(true);
    expect(validate({ dataCenter: 'US-01', trackEndpoint: '' })).toBe(false);
    expect(validate({ dataCenter: 'US-01', trackEndpoint: 'users_track' })).toBe(false);
  });

  it('offers the same values in the UI with no preselected default', () => {
    // No UI default: the field is required in both UIs, so create and edit start blank and the
    // admin must choose. A default would be applied on edit too (webapp antd initialValue) and
    // silently switch an older bulk account to standard on its next save.
    const field = loadJson('ui-config.json').uiConfig.form.fields.find(
      (f: { key: unknown }) => JSON.stringify(f.key) === '["options","trackEndpoint"]',
    );
    expect(field).toMatchObject({ component: 'selectField' });
    expect(field).not.toHaveProperty('default');
    expect(field).not.toHaveProperty('optional');
    // The webapp form shows `info`, Lookout shows `note`; both must carry the guidance.
    expect(field.info).toBe(field.note);
    expect(field.options.map((o: { value: string }) => o.value)).toEqual(
      accountSchema().optionsSchema.properties.trackEndpoint.enum,
    );
  });
});

// MaxCompute reverse ETL source (ACT2-1534). The source and the SOURCE_MAXCOMPUTE account share one
// gate, as ClickHouse's do. v1 is AccessKey only, SQL models and upsert.
const MAXCOMPUTE_GATE = {
  gate: { flags: [{ name: 'AMP_enable-maxcompute-retl-source', value: false }] },
};

type MaxComputeFieldCase = {
  id: string;
  field: 'endpoint' | 'project' | 'accessKeyId' | 'rudderSchema';
  input: string;
  verdict: 'pass' | 'fail';
};

function maxComputeFieldCases(): MaxComputeFieldCase[] {
  return readJson('test/data/validation/accounts/maxcompute-fields.json').cases;
}

const maxComputeAccountSchema = () =>
  getAccountDefinitionSchema('maxcompute', 'SOURCE_MAXCOMPUTE', 'sources');

const maxComputeOptions = (): Record<string, unknown> => ({
  endpoint: 'https://service.me-east-1.maxcompute.aliyun.com/api',
  project: 'analytics',
  accessKeyId: 'LTAI5tExample',
});

describe('maxcompute source definition', () => {
  const loadSource = async () => (await getSourceDefinitionConfig('maxcompute')).default;

  it('links SOURCE_MAXCOMPUTE and declares upsert, mirror and full over SQL models only', async () => {
    const srcDefConfig = await loadSource();
    await expect(validateSourceDefinitions(srcDefConfig)).resolves.toEqual(true);
    expect(srcDefConfig).toMatchObject({
      name: 'maxcompute',
      category: 'warehouse',
      type: 'warehouse',
      displayName: 'MaxCompute',
    });
    expect(srcDefConfig.config.supportedAccountDefinitions.rudderAccountId).toEqual([
      'SOURCE_MAXCOMPUTE',
    ]);
    expect(srcDefConfig.options).toMatchObject({
      hidden: MAXCOMPUTE_GATE,
      syncBehaviours: ['upsert', 'mirror', 'full'],
      isSqlModelSupported: true,
      isAudienceSupported: false,
      isDataGraphSupported: false,
      supportsSyncSettings: true,
      icon: 'maxcompute',
    });
  });

  it('validateSourceDefinitions refuses the legacy feature-flag hidden object on maxcompute', async () => {
    const srcDefConfig = await loadSource();
    await expect(
      validateSourceDefinitions({
        ...srcDefConfig,
        options: {
          ...srcDefConfig.options,
          hidden: { featureFlagName: 'x', featureFlagValue: false },
        },
      }),
    ).rejects.toThrow();
  });

  it('the fixture file refuses inline credentials beside an account reference', () => {
    const entries = getIntegrationData('maxcompute', 'sources');
    expect(entries.filter((e) => e.result === false).map((e) => e.testTitle)).toEqual(
      expect.arrayContaining([
        'Account reference with an inline access key secret',
        'Account reference with a nested config object',
      ]),
    );
  });
});

describe('SOURCE_MAXCOMPUTE account definition', () => {
  const loadAccount = () =>
    getAccountDefinitionConfig('maxcompute', 'SOURCE_MAXCOMPUTE', 'sources');

  it('declares an access_key source account of type maxcompute that passes the account meta-schema', async () => {
    const accountConfig = await loadAccount();
    await expect(validateAccountDefinitions(accountConfig)).resolves.toEqual(true);
    expect(accountConfig).toMatchObject({
      name: 'SOURCE_MAXCOMPUTE',
      type: 'maxcompute',
      category: 'source',
      authenticationType: 'access_key',
    });
  });

  it('has the four options and the one secret, with no OSS role from the destination', async () => {
    const accountConfig = await loadAccount();
    expect(accountConfig.config.optionFields).toEqual([
      'endpoint',
      'project',
      'accessKeyId',
      'rudderSchema',
    ]);
    expect(accountConfig.config.secretFields).toEqual(['accessKeySecret']);
    expect(accountConfig.config.optionFields).not.toContain('ossRoleArn');
  });

  it('displayOptions.hidden is the same gate as the source', async () => {
    expect((await loadAccount()).displayOptions.hidden).toEqual(MAXCOMPUTE_GATE);
    expect((await getSourceDefinitionConfig('maxcompute')).default.options.hidden).toEqual(
      MAXCOMPUTE_GATE,
    );
  });
});

describe('SOURCE_MAXCOMPUTE account schema', () => {
  const validateOptions = () =>
    compileAccountSchemaWithErrorMessages(maxComputeAccountSchema().optionsSchema);
  const validateSecret = () =>
    compileAccountSchemaWithErrorMessages(maxComputeAccountSchema().secretSchema);

  it('is valid against the account meta-schema and has no combinedSchema', () => {
    const validate = compileAccountSchema(
      readJson('src/schemas/account/account-schema-schema.json'),
    );
    const accountSchema = maxComputeAccountSchema();
    const valid = validate(accountSchema);
    expect(validate.errors ?? []).toEqual([]);
    expect(valid).toBe(true);
    expect(accountSchema.combinedSchema).toBeUndefined();
  });

  it('optionFields and secretFields equal the schema property names', async () => {
    const accountConfig = await getAccountDefinitionConfig(
      'maxcompute',
      'SOURCE_MAXCOMPUTE',
      'sources',
    );
    const { optionsSchema, secretSchema } = maxComputeAccountSchema();
    expect(accountConfig.config.optionFields).toEqual(Object.keys(optionsSchema.properties));
    expect(accountConfig.config.secretFields).toEqual(Object.keys(secretSchema.properties));
  });

  it('requires endpoint, project and accessKeyId; rudderSchema is optional', () => {
    const validate = validateOptions();
    expect(maxComputeAccountSchema().optionsSchema.required).toEqual([
      'endpoint',
      'project',
      'accessKeyId',
    ]);
    expect(validate(maxComputeOptions())).toBe(true);
    ['endpoint', 'project', 'accessKeyId'].forEach((key) => {
      const options = maxComputeOptions();
      delete options[key];
      expect({ key, valid: validate(options) }).toEqual({ key, valid: false });
    });
  });

  it('the shared field fixtures hold unique ids and every case gets its verdict', () => {
    const cases = maxComputeFieldCases();
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
    const validate = validateOptions();
    const { properties } = maxComputeAccountSchema().optionsSchema;
    cases.forEach((c) => {
      const valid = validate({ ...maxComputeOptions(), [c.field]: c.input });
      expect({ id: c.id, verdict: valid ? 'pass' : 'fail' }).toEqual({
        id: c.id,
        verdict: c.verdict,
      });
      if (!valid) {
        expect({ id: c.id, messages: (validate.errors ?? []).map((e) => e.message) }).toEqual({
          id: c.id,
          messages: [properties[c.field].errorMessage],
        });
      }
    });
  });

  it('the endpoint fixtures cover the forms the LLD names', () => {
    const failing = maxComputeFieldCases()
      .filter((c) => c.field === 'endpoint' && c.verdict === 'fail')
      .map((c) => c.input);
    expect(failing).toEqual(
      expect.arrayContaining([
        'https://service.me-east-1.maxcompute.aliyun.com',
        'https://service.me-east-1.maxcompute.aliyun.com/api/',
        'http://service.me-east-1.maxcompute.aliyun.com/api',
        'https://service.me-east-1-vpc.maxcompute.aliyun-inc.com/api',
      ]),
    );
  });

  it('the access key secret takes 1 to 500 characters', () => {
    const validate = validateSecret();
    expect(validate({ accessKeySecret: 'x' })).toBe(true);
    expect(validate({ accessKeySecret: 'x'.repeat(500) })).toBe(true);
    [
      {},
      { accessKeySecret: '' },
      { accessKeySecret: 'x'.repeat(501) },
      { accessKeySecret: 5 },
    ].forEach((secret) =>
      expect({ secret, valid: validate(secret) }).toEqual({ secret, valid: false }),
    );
  });

  it('the AccessKey rules are the MaxCompute destination account rules', () => {
    const destination = getAccountDefinitionSchema(
      'maxcompute',
      'destination_maxcompute_access_key',
      'destinations',
    );
    const source = maxComputeAccountSchema();
    expect(source.optionsSchema.properties.accessKeyId.pattern).toBe(
      destination.optionsSchema.properties.accessKeyId.pattern,
    );
    expect(source.secretSchema.properties.accessKeySecret.pattern).toBe(
      destination.secretSchema.properties.accessKeySecret.pattern,
    );
  });

  it('option patterns use no lookaround, \\s or \\p{}', () => {
    const { properties } = maxComputeAccountSchema().optionsSchema;
    Object.entries(properties).forEach(([key, prop]) => {
      expect({
        key,
        unsafe: RE2_UNSAFE_PATTERN.test((prop as { pattern: string }).pattern),
      }).toEqual({ key, unsafe: false });
    });
  });
});

describe('maxcompute ui-config', () => {
  const loadUiConfig = () =>
    readJson('src/configurations/sources/maxcompute/ui-config.json').uiConfig[0];
  const field = (value: string) =>
    loadUiConfig().fields.find((f: { value: string }) => f.value === value);

  it('renders endpoint, project, AccessKey ID and secret in order, with no working-schema input', () => {
    expect(loadUiConfig().fields.map((f: { value: string }) => f.value)).toEqual([
      'endpoint',
      'project',
      'accessKeyId',
      'accessKeySecret',
    ]);
    expect(loadUiConfig()).toMatchObject({
      secretFields: ['accessKeySecret'],
      nameField: 'accessKeyId',
      schemaAlias: 'Schema',
    });
    expect(field('accessKeySecret')).toMatchObject({ secret: true, inputFieldType: 'password' });
  });

  it('ui-config regexes equal the account schema patterns', () => {
    const { optionsSchema, secretSchema } = maxComputeAccountSchema();
    ['endpoint', 'project', 'accessKeyId'].forEach((key) => {
      expect({ key, regex: field(key).regex }).toEqual({
        key,
        regex: optionsSchema.properties[key].pattern,
      });
    });
    expect(field('accessKeySecret').regex).toBe(secretSchema.properties.accessKeySecret.pattern);
  });

  it('every doc link points at the maxcompute reverse ETL page', () => {
    Object.values(loadUiConfig().docLinks).forEach((link) => {
      expect(link).toMatch(
        /^https:\/\/docs\.rudderstack\.com\/reverse-etl\/maxcompute(\/#[a-z-]+)?$/,
      );
    });
  });
});
