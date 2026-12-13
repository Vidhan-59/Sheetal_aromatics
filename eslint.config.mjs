import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { FlatCompat } from "@eslint/eslintrc"

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) })

/** Next.js's recommended rules (Core Web Vitals + TypeScript). Run with `npm run lint`. */
const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "public/**", "logs/**", "blog/runs/**", "next-env.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
]

export default eslintConfig
