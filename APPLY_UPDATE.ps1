# Run this script from the EXTRACTED updated folder, not from your existing project.
# Example: .\APPLY_UPDATE.ps1 "C:\xampp\htdocs\Library-Managment-System\crumb-recipe-app"
param([Parameter(Mandatory=$true)][string]$Target)
$source = $PSScriptRoot
$destination = (Resolve-Path $Target).Path
if (-not (Test-Path (Join-Path $destination '.git'))) { throw 'Target does not contain .git. Select your existing Crumb repository folder.' }
if (-not (Test-Path (Join-Path $destination 'package.json'))) { throw 'Target is not an Expo project folder.' }
$oldIndex = Join-Path $destination 'src\app\index.tsx'
if (Test-Path $oldIndex) { Remove-Item $oldIndex -Force }
Get-ChildItem -Path $source -Recurse -File | Where-Object { $_.Name -ne 'APPLY_UPDATE.ps1' -and $_.Name -ne 'WEEKLY_UPDATE_INSTRUCTIONS.txt' } | ForEach-Object {
  $relative = $_.FullName.Substring($source.Length).TrimStart('\')
  $out = Join-Path $destination $relative
  $parent = Split-Path $out -Parent
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  Copy-Item -LiteralPath $_.FullName -Destination $out -Force
}
Write-Host 'Crumb source update copied. Existing .git and node_modules were not modified.'
Write-Host 'Next: cd into your existing project, run npx tsc --noEmit, npx expo start -c, then git add -A / commit / push.'
