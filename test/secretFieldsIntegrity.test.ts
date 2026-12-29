import fs from 'fs';
import path from 'path';

const DESTINATIONS_DIR = path.join(__dirname, '../src/configurations/destinations');

// Identifiers that ui-config marks secret but that are not credentials.
// Do not add a credential here: declare it in config.secretKeys.
const UI_ONLY_MASKED_FIELDS: Record<string, string[]> = {
  clicksend: ['defaultCampaignSchedule', 'defaultSource'],
  lytics_bulk_upload: ['lyticsAccountId'],
  pinterest_tag: ['advertiserId'],
  snapchat_conversion: ['appId', 'pixelId', 'snapAppId'],
};

// Secret keys that have no ui-config field, so the ui-config check below cannot see them.
const SECRET_KEYS_WITHOUT_UI_FIELD: Record<string, string[]> = {
  mp: ['serviceAccountSecret'],
};

const readJson = (file: string) => JSON.parse(fs.readFileSync(file, 'utf-8'));

const findSecretFields = (node: any): string[] => {
  if (!node || typeof node !== 'object') return [];
  const key = node.configKey ?? node.value;
  const own = node.secret === true && typeof key === 'string' ? [key] : [];
  return [...own, ...Object.values(node).flatMap(findSecretFields)];
};

const destinations = fs
  .readdirSync(DESTINATIONS_DIR)
  .filter((name) => fs.existsSync(path.join(DESTINATIONS_DIR, name, 'ui-config.json')));

describe('Secret fields integrity', () => {
  // ui-config `secret` and db-config `secretKeys` must agree. Fields in includeKeys are skipped,
  // because the validator does not allow a key in both lists unless it is also in excludeKeys.
  it.each(destinations)('%s declares its server-only secret fields in secretKeys', (name) => {
    const { config } = readJson(path.join(DESTINATIONS_DIR, name, 'db-config.json'));
    const uiConfig = readJson(path.join(DESTINATIONS_DIR, name, 'ui-config.json'));
    const known = new Set([
      ...(config.secretKeys ?? []),
      ...(config.includeKeys ?? []),
      ...(UI_ONLY_MASKED_FIELDS[name] ?? []),
    ]);

    expect(findSecretFields(uiConfig).filter((key) => !known.has(key))).toEqual([]);
  });

  it.each(Object.entries(SECRET_KEYS_WITHOUT_UI_FIELD))(
    '%s keeps its secret keys that have no ui-config field',
    (name, keys) => {
      const { config } = readJson(path.join(DESTINATIONS_DIR, name, 'db-config.json'));

      expect(config.secretKeys).toEqual(expect.arrayContaining(keys));
    },
  );
});
