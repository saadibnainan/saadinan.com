import {defineConfig} from 'vite';
import {reactRouter} from '@react-router/dev/vite';
import stylex from '@stylexjs/unplugin';
import {imagetools} from 'vite-imagetools';

export default defineConfig({
  plugins: [stylex.vite(), reactRouter(), imagetools()],
});
