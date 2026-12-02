# Publica este site no Cloudflare Pages.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
npm run build
npx --yes wrangler@4 pages deploy dist --project-name=futuro-proximo --commit-dirty=true