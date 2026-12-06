import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'd3wxofxl',
    dataset: 'production',
  },
  server: {
    host: '0.0.0.0',
    port: 3333,
  },
})
