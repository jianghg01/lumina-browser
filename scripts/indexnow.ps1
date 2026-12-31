<#
  Submit all URLs in sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver and other participating engines).
  Run only after the site is deployed and publicly reachable.

  Usage:
    powershell -ExecutionPolicy Bypass -File .\scripts\indexnow.ps1
#>
$ErrorActionPreference = "Stop"
$siteRoot = Split-Path -Parent $PSScriptRoot
$domain = "lumina-browser.top"
$keyFile = Get-ChildItem -Path $siteRoot -Filter "*.txt" | Where-Object { $_.Name -match '^[a-f0-9]{32}\.txt$' } | Select-Object -First 1
if (-not $keyFile) { throw "No IndexNow key file (<32 hex>.txt) found in $siteRoot" }
$key = (Get-Content -LiteralPath $keyFile.FullName -Raw).Trim()
[xml]$sitemap = Get-Content -LiteralPath (Join-Path $siteRoot "sitemap.xml") -Raw
$urls = @($sitemap.urlset.url | ForEach-Object { $_.loc } | Where-Object { $_ })
if ($urls.Count -eq 0) { throw "No URLs found in sitemap.xml" }

$payload = @{
  host        = $domain
  key         = $key
  keyLocation = "https://$domain/$($keyFile.Name)"
  urlList     = $urls
} | ConvertTo-Json -Depth 4

$resp = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" -Method Post -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($payload)) -TimeoutSec 30
"Submitted $($urls.Count) URLs to IndexNow. HTTP $($resp.StatusCode)"
