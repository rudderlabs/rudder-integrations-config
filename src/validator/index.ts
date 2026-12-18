import fs from 'fs';
import path from 'path';
import { glob } from 'glob';
import Ajv, { ValidateFunction } from 'ajv';
import addKeywords from 'ajv-keywords';
import ajvErrors from 'ajv-errors';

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

let validators: Record<string, ValidateFunction> = {};

export type AccountDefinitionConfigs = Record<string, { config?: { secretFields?: string[] } }>;

// Custom validation rule interface
interface ValidationRule {
  description: string;
  validate: (
    destDefConfig: Record<string, unknown>,
    accountDefinitions?: AccountDefinitionConfigs,
  ) => { isValid: boolean; errorMessage?: string };
}

// Secret fields of the account definitions a destination lists in supportedAccountDefinitions.
// Listing one of them in includeKeys is the explicit opt-in that lets device-mode SDKs receive it.
function accountBackedSecretFields(
  supportedAccountDefinitions: unknown,
  accountDefinitions: AccountDefinitionConfigs = {},
): string[] {
  if (!supportedAccountDefinitions || typeof supportedAccountDefinitions !== 'object') {
    return [];
  }
  return (Object.values(supportedAccountDefinitions).flat() as string[]).flatMap(
    (name) => accountDefinitions[name]?.config?.secretFields ?? [],
  );
}

// Destination definition validation rules
const destinationDefinitionRules: ValidationRule[] = [
  {
    description:
      'Secret keys must not be in includeKeys unless also in excludeKeys or a secretField of a listed account definition',
    validate: (destDefConfig, accountDefinitions) => {
      const { secretKeys, includeKeys, excludeKeys, supportedAccountDefinitions } =
        destDefConfig.config as Record<string, unknown>;
      const optedInSecrets = accountBackedSecretFields(
        supportedAccountDefinitions,
        accountDefinitions,
      );

      if (
        Array.isArray(includeKeys) &&
        Array.isArray(secretKeys) &&
        includeKeys.length > 0 &&
        secretKeys.length > 0
      ) {
        // Find secrets in includeKeys that are NOT in excludeKeys
        // (excludeKeys wins when a key is in both)
        const secretsInIncludeKeys = secretKeys.filter(
          (key: string) =>
            includeKeys.includes(key) &&
            !(Array.isArray(excludeKeys) && excludeKeys.includes(key)) &&
            !optedInSecrets.includes(key),
        );

        if (secretsInIncludeKeys.length > 0) {
          return {
            isValid: false,
            errorMessage: `Secret keys must not be exposed to client-side. Found in config.includeKeys but not in config.excludeKeys: ${secretsInIncludeKeys.join(
              ', ',
            )}. Add these to config.excludeKeys to prevent exposure, or, for a key device-mode SDKs need, declare it as a secretField of an account definition listed in config.supportedAccountDefinitions.`,
          };
        }
      }

      return { isValid: true };
    },
  },
  {
    description:
      'includeKeys must be defined when at least one source type supports device/hybrid mode',
    validate: (destDefConfig) => {
      const { supportedConnectionModes, includeKeys } = destDefConfig.config as Record<
        string,
        unknown
      >;

      const isDeviceModeSupported =
        supportedConnectionModes &&
        Object.values(supportedConnectionModes).some(
          (modes: unknown) =>
            Array.isArray(modes) && (modes.includes('device') || modes.includes('hybrid')),
        );

      if (isDeviceModeSupported && (!Array.isArray(includeKeys) || includeKeys.length === 0)) {
        return {
          isValid: false,
          errorMessage:
            'config.includeKeys must be defined and non-empty when at least one source type supports device/hybrid mode',
        };
      }

      return { isValid: true };
    },
  },
  {
    description: 'Event filtering fields must be defined only in destConfig.defaultConfig',
    validate: (destDefConfig) => {
      const { config } = destDefConfig;

      if (!config || typeof config !== 'object' || Array.isArray(config)) {
        return { isValid: true };
      }

      const { destConfig } = config as Record<string, unknown>;

      if (!destConfig || typeof destConfig !== 'object' || Array.isArray(destConfig)) {
        return { isValid: true };
      }

      const eventFilteringFields = [
        'eventFilteringOption',
        'whitelistedEvents',
        'blacklistedEvents',
      ];

      const violations = Object.entries(destConfig as Record<string, unknown>).flatMap(
        ([section, sectionConfig]) => {
          if (section === 'defaultConfig' || !Array.isArray(sectionConfig)) {
            return [];
          }

          const fieldsInSourceConfig = eventFilteringFields.filter((field) =>
            sectionConfig.includes(field),
          );

          if (fieldsInSourceConfig.length === 0) {
            return [];
          }

          return [
            `Found ${fieldsInSourceConfig
              .map((field) => `'${field}'`)
              .join(', ')} in destConfig.${section}`,
          ];
        },
      );

      if (violations.length > 0) {
        return {
          isValid: false,
          errorMessage: `Event filtering fields must be in destConfig.defaultConfig, not in source-type sections. ${violations.join(
            '; ',
          )}`,
        };
      }

      return { isValid: true };
    },
  },
  // TODO: Uncomment once we have cleaned up all the destination definitions
  // {
  //   description: 'includeKeys must not be defined when the destination only supports cloud mode',
  //   validate: (destDefConfig) => {
  //     const { supportedConnectionModes, includeKeys } = destDefConfig.config as Record<
  //       string,
  //       unknown
  //     >;

  //     if (
  //       supportedConnectionModes &&
  //       Object.values(supportedConnectionModes).every((modes: string[]) => modes.includes('cloud'))
  //      && Array.isArray(includeKeys) && includeKeys.length > 0) {
  //         return {
  //           isValid: false,
  //           errorMessage:
  //             'config.includeKeys must not be defined when the destination only supports cloud mode',
  //         };
  //       }

  //     return { isValid: true };
  //   },
  // },
  // TODO: Uncomment once we have cleaned up all the destination definitions
  // {
  //   description:
  //     'includeKeys and excludeKeys must not be defined when the destination only supports cloud mode',
  //   validate: (destDefConfig) => {
  //     const { supportedConnectionModes, includeKeys, excludeKeys } = destDefConfig.config as Record<
  //       string,
  //       unknown
  //     >;

  //     if (
  //       supportedConnectionModes &&
  //       Object.values(supportedConnectionModes).every((modes: string[]) => modes.includes('cloud'))
  //      && (
  //         (Array.isArray(includeKeys) && includeKeys.length > 0) ||
  //         (Array.isArray(excludeKeys) && excludeKeys.length > 0)
  //       )) {
  //         return {
  //           isValid: false,
  //           errorMessage:
  //             'config.includeKeys and config.excludeKeys must not be defined when the destination only supports cloud mode',
  //         };
  //       }

  //     return { isValid: true };
  //   },
  // },
];

function applyAdditionalRulesValidation(
  destDefConfig: Record<string, unknown>,
  accountDefinitions?: AccountDefinitionConfigs,
): void {
  const errors: string[] = [];

  destinationDefinitionRules.forEach((rule) => {
    const result = rule.validate(destDefConfig, accountDefinitions);
    if (!result.isValid && result.errorMessage) {
      errors.push(result.errorMessage);
    }
  });

  if (errors.length > 0) {
    throw new Error(JSON.stringify(errors));
  }
}

async function importJsonFromFile(file: string) {
  const content = await fs.promises.readFile(file, { encoding: 'utf-8' });
  return JSON.parse(content);
}

async function initAjvValidators() {
  const files = await glob(path.join(__dirname, '../configurations/**/schema.json'));
  const [contents, dbConfigs] = await Promise.all([
    Promise.all(files.map(importJsonFromFile)),
    Promise.all(
      files.map((file) =>
        importJsonFromFile(file.replace(/schema\.json$/, 'db-config.json')).catch((e) => {
          if (e.code !== 'ENOENT') throw e;
        }),
      ),
    ),
  ]);

  files.forEach((file, i) => {
    const intgDir = path.dirname(file);
    const intgName = path.basename(intgDir);
    const intgType = path.basename(path.dirname(intgDir));
    const archivedVersion = file.match(
      /[/\\](destinations|sources)[/\\]([^/\\]+)[/\\]versions[/\\]([1-9]\d*)[/\\]schema\.json$/,
    );
    const key = archivedVersion
      ? `${archivedVersion[1]}___${archivedVersion[2]}___${archivedVersion[3]}`
      : `${intgType}___${intgName}`;
    validators[key] = ajv.compile(contents[i].configSchema || {});
    // The current definition is also its own major, so an explicit current version resolves too.
    const currentMajor = !archivedVersion && dbConfigs[i]?.version?.split('.')[0];
    if (currentMajor) validators[`${key}___${currentMajor}`] = validators[key];
  });
}

export function validateConfig(
  definitionName: string,
  config: Record<string, unknown>,
  intgType: string,
  throwErrorOnMissingValidations = false,
  version: number | undefined = undefined,
) {
  if (!definitionName) {
    throw new Error('Missing definitionName');
  }

  const validationKey = `${intgType}___${definitionName}${
    version === undefined ? '' : `___${version}`
  }`;
  const validationMethod = validators[validationKey];
  if (!validationMethod && throwErrorOnMissingValidations) {
    throw new Error(
      `No validation method found for definition ${definitionName}${
        version === undefined ? '' : ` version ${version}`
      }`,
    );
  }

  if (validationMethod && !validationMethod(config) && validationMethod.errors) {
    const errorMessages = validationMethod.errors.map((e) => {
      const propertyName = e.instancePath.slice(1).replace(/\//g, '.');
      return `${propertyName} ${e.message}`;
    });

    throw new Error(JSON.stringify(errorMessages));
  }
}

// accountDefinitions maps account definition names to their db-config. Without it no secret key may
// appear in includeKeys, because the account-backed exception cannot be checked.
export async function validateDestinationDefinitions(
  destDefConfig: Record<string, unknown>,
  accountDefinitions?: AccountDefinitionConfigs,
): Promise<boolean> {
  const ddAjv = new Ajv({
    allErrors: true,
    useDefaults: true,
    strict: true,
    strictSchema: true,
    strictRequired: true,
    strictNumbers: true,
    strictTypes: true,
    strictTuples: true,
  });
  addKeywords(ddAjv, ['uniqueItemProperties']);
  ajvErrors(ddAjv);

  const validator = ddAjv.compile(
    await importJsonFromFile(path.join(__dirname, '../schemas/destinations/db-config-schema.json')),
  );

  if (validator && !validator(destDefConfig) && validator.errors) {
    const errorMessages: string[] = validator.errors.map((e) => {
      const propertyName = e.instancePath.slice(1).replace(/\//g, '.');
      return `${propertyName} ${e.message}`;
    });

    throw new Error(JSON.stringify(errorMessages));
  }

  // Apply custom validation rules
  applyAdditionalRulesValidation(destDefConfig, accountDefinitions);

  return true;
}

export async function validateSourceDefinitions(
  srcDefConfig: Record<string, unknown>,
): Promise<boolean> {
  const ddAjv = new Ajv({
    allErrors: true,
    useDefaults: true,
    strict: true,
    strictSchema: true,
    strictRequired: true,
    strictNumbers: true,
    strictTypes: true,
    strictTuples: true,
  });
  addKeywords(ddAjv, ['uniqueItemProperties']);
  ajvErrors(ddAjv);

  const validator = ddAjv.compile(
    await importJsonFromFile(path.join(__dirname, '../schemas/sources/db-config-schema.json')),
  );

  if (validator && !validator(srcDefConfig) && validator.errors) {
    const errorMessages: string[] = validator.errors.map((e) => {
      const propertyName = e.instancePath.slice(1).replace(/\//g, '.');
      return `${propertyName} ${e.message}`;
    });

    throw new Error(JSON.stringify(errorMessages));
  }
  return true;
}

export async function validateAccountDefinitions(
  accDefConfig: Record<string, unknown>,
): Promise<boolean> {
  const ddAjv = new Ajv({
    allErrors: true,
    useDefaults: true,
    strict: true,
    strictSchema: true,
    strictRequired: true,
    strictNumbers: true,
    strictTypes: true,
    strictTuples: true,
  });
  addKeywords(ddAjv, ['uniqueItemProperties']);
  ajvErrors(ddAjv);

  const validator = ddAjv.compile(
    await importJsonFromFile(
      path.join(__dirname, '../schemas/account/account-db-config-schema.json'),
    ),
  );

  if (validator && !validator(accDefConfig) && validator.errors) {
    const errorMessages: string[] = validator.errors.map((e) => {
      const propertyName = e.instancePath.slice(1).replace(/\//g, '.');
      return `${propertyName} ${e.message}`;
    });

    throw new Error(JSON.stringify(errorMessages));
  }
  return true;
}

export async function init() {
  validators = {};
  await initAjvValidators();
}

export default {
  validateConfig,
  validateSourceDefinitions,
  validateDestinationDefinitions,
  validateAccountDefinitions,
  init,
};
