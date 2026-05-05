import { defineConfig, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    // Transform .js files that contain JSX before Rollup's import analysis runs.
    // Without this, Rollup refuses to parse JSX syntax inside .js files.
    {
      name: 'treat-js-as-jsx',
      enforce: 'pre',
      async transform(code, id) {
        if (!id.includes('node_modules') && id.endsWith('.js')) {
          return transformWithEsbuild(code, id, {
            loader: 'jsx',
            jsx: 'automatic',
          });
        }
      },
    },
    react({ include: /\.(jsx?|tsx?)$/ }),
  ],
  // Expose REACT_APP_* env vars (alongside the default VITE_* prefix)
  envPrefix: ['VITE_', 'REACT_APP_'],
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
