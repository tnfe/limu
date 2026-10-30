import { terser } from 'rollup-plugin-terser';
import typescript from 'rollup-plugin-typescript';

const plugins = [
  typescript({
    exclude: 'node_modules/**',
    typescript: require('typescript'),
  }),
];
let umdOutput = {
  format: 'umd',
  name: 'limu',
  file: 'dist/limu.js',
};

const isMJS = process.env.MJS === 'true';
if (isMJS) {
  umdOutput.format = 'es';
  umdOutput.file = 'dist/limu.mjs';
}

if (process.env.MIN === 'true') {
  plugins.push(terser());
  umdOutput.file = `dist/limu.min.${isMJS ? 'mjs' : 'js'}`;
}

module.exports = {
  input: 'src/index.ts',
  plugins,
  output: [umdOutput],
};
