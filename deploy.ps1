param(
    [string]$Message,
    [switch]$Direct
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8;
$ErrorActionPreference = "Continue"
if (Test-Path variable:PSNativeCommandUseErrorActionPreference) {
    $PSNativeCommandUseErrorActionPreference = $false
}

if (-not $Message) {
    $dateStr = Get-Date -Format "yyyy-MM-dd HH:mm"
    $Message = "chore: update site ($dateStr)"
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  PageAutoFlow Promo - Cloudflare Deploy" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

if ($Direct) {
    Write-Host "[1/2] Building production site (npm run build)..." -ForegroundColor Yellow
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Build failed." -ForegroundColor Red
        exit $LASTEXITCODE
    }

    Write-Host "[2/2] Uploading directly to Cloudflare Pages..." -ForegroundColor Yellow
    npx wrangler pages deploy dist --project-name pageautoflow-promo
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Deploy to Cloudflare failed." -ForegroundColor Red
        exit $LASTEXITCODE
    }

    Write-Host "`n✔ Direct deployment to Cloudflare Pages completed!" -ForegroundColor Green
    Write-Host "URL: https://pageautoflow-promo.pages.dev" -ForegroundColor Cyan
    exit 0
}

Write-Host "[1/3] Staging changes (git add .)..." -ForegroundColor Yellow
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "git add failed." -ForegroundColor Red
    exit $LASTEXITCODE
}

$status = git status --porcelain
if (-not $status) {
    Write-Host "No changes to commit (working tree clean)." -ForegroundColor Green
} else {
    Write-Host "[2/3] Creating commit (git commit)..." -ForegroundColor Yellow
    git commit -m $Message
    if ($LASTEXITCODE -ne 0) {
        Write-Host "git commit failed." -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

Write-Host "[3/3] Pushing to GitHub (origin main)..." -ForegroundColor Yellow
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "git push failed." -ForegroundColor Red
    exit $LASTEXITCODE
}

Write-Host "`n✔ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host "Cloudflare Pages will build and deploy automatically (~1-2 min)." -ForegroundColor White
Write-Host "Live URL: https://pageautoflow-promo.pages.dev" -ForegroundColor Cyan
