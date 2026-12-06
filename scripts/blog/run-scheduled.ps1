# One unattended /blog-post run (called by the "Sheetal Blog Post" scheduled task).
# Writes a DRAFT only. A human reviews it and runs `npm run blog:publish`.
# Log: blog/runs/<date>.log
$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
Set-Location $root
$runs = Join-Path $root "blog\runs"
New-Item -ItemType Directory -Force $runs | Out-Null
$log = Join-Path $runs ("{0:yyyy-MM-dd_HHmm}.log" -f (Get-Date))

# Only what the pipeline needs: file edits in the project, web research, and the blog npm scripts.
# claude-blog's own scripts may need more (e.g. python). If a run stops on a permission, add that tool here.
$allowed = @(
    "Read", "Write", "Edit", "Glob", "Grep", "WebSearch", "WebFetch", "Skill",
    "Bash(npm run blog:new:*)", "Bash(npm run blog:check:*)", "Bash(npm run -s blog:new:*)", "Bash(npm run -s blog:check:*)",
    "Bash(python:*)"
) -join ","

& claude -p "/blog-post" --permission-mode acceptEdits --allowedTools $allowed *>&1 | Tee-Object -FilePath $log
