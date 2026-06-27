import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  {
    // The upstream scaffold predates the React 19 compiler lint rules. Keep its
    // existing code lintable while enforcing hook correctness for OpsLex below.
    rules: {
      '@next/next/no-assign-module-variable': 'off',
      'react/display-name': 'off',
      'react-hooks/error-boundaries': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/rules-of-hooks': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/static-components': 'off',
    },
  },
  {
    files: [
      'src/features/opslex/**/*.{ts,tsx}',
      'src/app/**/(opslex)/**/*.{ts,tsx}',
    ],
    rules: {
      'react-hooks/rules-of-hooks': 'error',
    },
  },
  globalIgnores([
    '.next/**',
    '.open-next/**',
    '.source/**',
    'coverage/**',
    'node_modules/**',
    'src/shared/types/cloudflare.d.ts',
  ]),
]);
