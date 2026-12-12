import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypeScript from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypeScript,
  {
    ignores: [
      '.next/',
      'src/migrations/**',
      'src/payload-types.ts',
      'src/payload-generated-schema.ts',
      '.agents/**',
      '.codex/**',
      'docs/drafts/**',
    ],
  },
]

export default eslintConfig
