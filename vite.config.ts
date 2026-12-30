import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

const rootDir = process.cwd();

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(rootDir, 'index.html'),
          caseDv: path.resolve(rootDir, 'case-dactylovox.html'),
          caseEf: path.resolve(rootDir, 'case-examflow.html'),
          caseReq: path.resolve(rootDir, 'case-requisition.html'),
          caseMsm: path.resolve(rootDir, 'case-msm-inventory.html'),
          about: path.resolve(rootDir, 'about.html'),
          contact: path.resolve(rootDir, 'contact.html'),
          education: path.resolve(rootDir, 'education.html'),
          experience: path.resolve(rootDir, 'experience.html'),
          projects: path.resolve(rootDir, 'projects.html'),
          skills: path.resolve(rootDir, 'skills.html'),
          fde: path.resolve(rootDir, 'forward-deployed-engineer.html'),
          notFound: path.resolve(rootDir, '404.html'),
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
