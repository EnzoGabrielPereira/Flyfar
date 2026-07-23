import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

function copyBrainImagesPlugin() {
  return {
    name: 'copy-brain-images',
    configureServer() {
      const publicImages = path.resolve(__dirname, './public/images');
      if (!fs.existsSync(publicImages)) {
        fs.mkdirSync(publicImages, { recursive: true });
      }
      const brainDir = 'C:\\Users\\Aluno\\.gemini\\antigravity-ide\\brain\\00051282-0bc1-4a5c-a818-07de771f0c39';
      const maps = [
        ['looktall_london_hero_1784760736333.png', 'london.png'],
        ['looktall_tokyo_hero_1784760747595.png', 'tokyo.png'],
        ['looktall_executive_jet_1784760760278.png', 'jet.png'],
      ];
      for (const [src, dest] of maps) {
        const srcPath = path.join(brainDir, src);
        const destPath = path.join(publicImages, dest);
        try {
          if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, destPath);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyBrainImagesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
