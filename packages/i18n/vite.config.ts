import { defineConfig } from 'vite'
import typescript from '@rollup/plugin-typescript'
import * as path from 'path'

const localeList = [
  'zhTW',
  'ja',
  'ko',
  'fr',
  'de',
  'es',
  'ru',
  'pt',
  'ptBR',
  'it',
  'nl',
  'pl',
  'tr',
  'ar',
  'he',
  'hi',
  'bn',
  'id',
  'ms',
  'vi',
  'th',
  'uk',
  'cs',
  'sk',
  'sv',
  'da',
  'fi',
  'nb',
  'el',
  'hu'
]

export default defineConfig(({ mode }) => {
  const name = 'i18n'
  if (mode === 'lib') {
    const entry: Record<string, string> = {
      i18n: path.resolve(__dirname, 'src/i18n/index.ts')
    }
    for (const locale of localeList) {
      entry[`locales/${locale}`] = path.resolve(
        __dirname,
        `src/i18n/lang/${locale}.ts`
      )
    }
    return {
      plugins: [
        {
          ...typescript({
            tsconfig: './tsconfig.json',
            include: ['./src/i18n/**']
          }),
          apply: 'build',
          declaration: true,
          declarationDir: 'types/',
          rootDir: '/'
        }
      ],
      build: {
        lib: {
          entry,
          formats: ['es', 'cjs'],
          fileName: (format, entryName) =>
            `${entryName}.${format === 'es' ? 'js' : 'cjs'}`
        },
        rollupOptions: {
          output: {
            sourcemap: true
          },
          external: ['@hufe921/canvas-editor']
        }
      }
    }
  }
  return {
    base: `/${name}/`,
    resolve: {
      alias: [
        {
          find: /^@hufe921\/canvas-editor-plugin-i18n\/locales\/([^/]+)$/,
          replacement: `${path.resolve(__dirname, 'src/i18n/lang')}/$1.ts`
        },
        {
          find: /^@hufe921\/canvas-editor-plugin-i18n$/,
          replacement: path.resolve(__dirname, 'src/i18n/index.ts')
        }
      ]
    },
    server: {
      host: '0.0.0.0'
    }
  }
})
