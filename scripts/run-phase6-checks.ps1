$ErrorActionPreference = 'Stop'

Write-Host 'ALEYNA Phase 6: release checks' -ForegroundColor Cyan
node .\scripts\phase6-preflight.mjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$commands = @(
  @('run', 'typecheck'),
  @('run', 'lint'),
  @('test'),
  @('run', 'i18n:check'),
  @('run', 'build')
)

foreach ($commandArgs in $commands) {
  Write-Host ("`n> npm " + ($commandArgs -join ' ')) -ForegroundColor Yellow
  & npm @commandArgs
  if ($LASTEXITCODE -ne 0) {
    Write-Host "FAILED: npm $($commandArgs -join ' ')" -ForegroundColor Red
    exit $LASTEXITCODE
  }
}

Write-Host "`nAll configured release commands passed." -ForegroundColor Green
