import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'lhw9s3sn',
    dataset: 'production'
  },
  schemaExtraction: {
    // The site reads published content only, so required fields are always present.
    enforceRequiredFields: true,
  },
  typegen: {
    path: '../lib/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../sanity.types.ts',
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
