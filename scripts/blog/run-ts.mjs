/**
 * Runs a TypeScript script with the project's "@/..." alias, without installing tsx.
 *
 *   node scripts/blog/run-ts.mjs scripts/indexnow.mts /guides/my-guide
 */
import path from "node:path"
import { fail, importTs } from "./lib/shared.mjs"

const [script, ...rest] = process.argv.slice(2)
if (!script) fail("Usage: node scripts/blog/run-ts.mjs <file.ts|.mts> [args…]")
// The script sees its own arguments, as if run directly.
process.argv = [process.argv[0], path.resolve(script), ...rest]
await importTs(script)
