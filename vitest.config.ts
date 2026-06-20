import { fileURLToPath, URL } from 'node:url';

import { configDefaults, defineConfig } from 'vitest/config';

const fromRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@routes': fromRoot('./src/WebApi/Routes'),
      '@models': fromRoot('./src/Domain/Models'),
      '@dtos': fromRoot('./src/Domain/Dtos'),
      '@controllers': fromRoot('./src/WebApi/Controllers'),
      '@services': fromRoot('./src/Application.Services'),
      '@repos': fromRoot('./src/DataAccess/Sql/Repositories'),
      '@helpers': fromRoot('./src/Helpers'),
      '@constants': fromRoot('./src/constants.ts')
    }
  },
  test: {
    globals: true,
    include: ['src/**/*.spec.ts'],
    exclude: [
      ...configDefaults.exclude,
      'src/Test/Controllers/UserController/UploadProfileImageRouteHandler.spec.ts'
    ],
    setupFiles: ['src/Test/setup.ts']
  }
});
