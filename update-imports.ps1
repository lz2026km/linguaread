$files = Get-ChildItem -Path "src" -Recurse -Include "*.ts", "*.tsx" -ErrorAction SilentlyContinue | Where-Object { $_.FullName -notmatch 'node_modules' }
$updatedCount = 0
foreach ($file in $files) {
  $content = Get-Content -LiteralPath $file.FullName -Raw -ErrorAction SilentlyContinue
  if (-not $content) { continue }
  if ($content -notmatch "from\s+['""][^'""']*ui/Toast['""]") { continue }

  $newContent = [regex]::Replace($content, "import\s+\{([^}]*?)\}\s+from\s+(['""][^'""']*ui/Toast['""])\s*;", {
    param($match)
    $imports = $match.Groups[1].Value
    $from = $match.Groups[2].Value
    $importsArr = $imports -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ }
    $hasUseToast = $importsArr | Where-Object { $_ -eq 'useToast' }
    if (-not $hasUseToast) { return $match.Value }
    $otherImports = ($importsArr | Where-Object { $_ -ne 'useToast' }) -join ', '
    $relativePath = ($from.Trim('"', "'") -replace '/Toast$','') + '/useToast'
    $result = ""
    if ($otherImports) {
      $result = "import { $otherImports } from $from;`nimport { useToast } from '$relativePath';"
    } else {
      $result = "import { useToast } from '$relativePath';"
    }
    return $result
  })

  if ($newContent -ne $content) {
    Set-Content -LiteralPath $file.FullName -Value $newContent -Encoding utf8
    $updatedCount++
    Write-Host "Updated: $($file.FullName)"
  }
}
Write-Host "`nTotal updated: $updatedCount"
