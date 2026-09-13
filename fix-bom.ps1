$files = Get-ChildItem -Path "src" -Recurse -Include "*.ts", "*.tsx" -ErrorAction SilentlyContinue | Where-Object { $_.FullName -notmatch 'node_modules' }
$fixed = 0
foreach ($file in $files) {
  $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
  # BOM is EF BB BF
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    $newBytes = $bytes[3..($bytes.Length - 1)]
    [System.IO.File]::WriteAllBytes($file.FullName, $newBytes)
    $fixed++
    Write-Host "Removed BOM: $($file.FullName)"
  }
}
Write-Host "`nTotal BOM removed: $fixed"
