import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// svgr: `import Icon from './icon.svg?react'` gives a React component (used by src/shared/Icon.jsx)
export default defineConfig({ plugins: [react(), svgr()], base: '/' });
