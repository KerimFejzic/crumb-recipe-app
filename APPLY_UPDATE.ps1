# Run from your existing crumb-recipe-app folder AFTER copying the updated files.
# Remove ONLY routes superseded by the new Labs 6-9 nested route tree.
$oldRoutes = @(
  'src/app/(tabs)/index.tsx',
  'src/app/(tabs)/saved.tsx',
  'src/app/recipe/[id].tsx',
  'src/app/recipe-form.tsx'
)
foreach ($old in $oldRoutes) {
  if (Test-Path -LiteralPath $old) {
    Remove-Item -LiteralPath $old
    Write-Host "Removed old route: $old"
  }
}
Write-Host 'Next: npm install; npx expo start -c; npx tsc --noEmit'
