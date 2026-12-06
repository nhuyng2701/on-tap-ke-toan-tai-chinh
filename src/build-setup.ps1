# Tạo trình cài đặt KeToanTaiChinh-Setup-vX.Y.Z.exe: nén ứng dụng (các tệp trong git + KeToanTaiChinh.exe)
# thành payload.zip rồi nhúng vào Setup.cs. Chạy sau khi đã build KeToanTaiChinh.exe bằng build.bat.
param([string]$OutDir = (Join-Path $PSScriptRoot '..\..\dist'))
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $repo
$ver = ([regex]'AssemblyVersion\("(\d+\.\d+\.\d+)').Match((Get-Content "$PSScriptRoot\Setup.cs" -Raw -Encoding UTF8)).Groups[1].Value
Add-Type -AssemblyName System.IO.Compression.FileSystem
$tmp = Join-Path $env:TEMP ('ktcsetup_' + [guid]::NewGuid())
New-Item -ItemType Directory -Force $tmp | Out-Null
try {
  $files = @(git ls-files) + 'KeToanTaiChinh.exe'
  foreach ($f in ($files | Sort-Object -Unique)) {
    $dst = Join-Path "$tmp\pkg" $f; New-Item -ItemType Directory -Force (Split-Path $dst) | Out-Null
    Copy-Item -LiteralPath (Join-Path $repo $f) $dst
  }
  $payload = Join-Path $tmp 'payload.zip'
  [IO.Compression.ZipFile]::CreateFromDirectory("$tmp\pkg", $payload, 'Optimal', $false)
  New-Item -ItemType Directory -Force $OutDir | Out-Null
  $out = Join-Path (Resolve-Path $OutDir) "KeToanTaiChinh-Setup-v$ver.exe"
  $csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
  if (-not (Test-Path $csc)) { $csc = "$env:WINDIR\Microsoft.NET\Framework\v4.0.30319\csc.exe" }
  & $csc /nologo /codepage:65001 /target:winexe /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.IO.Compression.dll /reference:System.IO.Compression.FileSystem.dll "/resource:$payload,payload.zip" "/out:$out" "$PSScriptRoot\Setup.cs"
  if ($LASTEXITCODE -ne 0) { throw 'Biên dịch Setup.cs thất bại' }
  "Da tao $out ($([math]::Round((Get-Item $out).Length/1MB,1)) MB, $((Get-ChildItem "$tmp\pkg" -Recurse -File).Count) tep)"
} finally { Remove-Item -Recurse -Force $tmp }
