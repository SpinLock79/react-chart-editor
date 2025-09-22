import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import babel from '@rollup/plugin-babel';
import replace from '@rollup/plugin-replace';
import { terser } from 'rollup-plugin-terser';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'src/index.js',
  output: [
    {
      file: 'lib/index.js',
      format: 'cjs',
      exports: 'named',
      sourcemap: true
    },
    {
      file: 'lib/index.esm.js',
      format: 'esm',
      exports: 'named',
      sourcemap: true
    }
  ],
  plugins: [
    postcss({
      extract: true,
      minimize: true,
      extensions: ['.css']
    }),
    peerDepsExternal(),

    resolve({
      browser: true,
      preferBuiltins: false,
      extensions: ['.js', '.jsx', '.json', '.ts', '.tsx', '.css']
    }),

    commonjs({
      include: ['node_modules/**', '../plotly.js/**/*.js'],
      requireReturnsDefault: 'auto',
      defaultIsModuleExports: 'auto',
      transformMixedEsModules: true
    }),

    replace({
      'process.env.NODE_ENV': JSON.stringify('production'),
      preventAssignment: true
    }),

    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
      presets: [
        ['@babel/preset-env', {
          modules: false,
          targets: {
            browsers: ['> 1%', 'last 2 versions']
          }
        }],
        ['@babel/preset-react', {
          runtime: 'automatic'
        }]
      ]
    }),
    terser()
  ],
  external: ['react', 'react-dom']
};