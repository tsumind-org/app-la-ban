# Edge hồ sơ riêng cho phiên nộp cửa hàng (SECURITY_BASELINE.md 12.14). -Viec mo | dong | xoa. Cổng gỡ lỗi chỉ nghe 127.0.0.1.
param([ValidateSet('mo', 'dong', 'xoa')][string]$Viec = 'mo', [int]$Cong = 9333, [string]$Url = 'about:blank', [string]$Ten = 'edge-nop-duyet', [switch]$An)
$ErrorActionPreference = 'Stop'
if ($Ten -notmatch '^[a-z0-9-]+$') { throw 'Ten chi gom chu thuong, so, gach noi' }
$thuMuc = Join-Path $env:LOCALAPPDATA "TsuMIND\$Ten"
function CuaTa { @(Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'msedge.exe' -and $_.CommandLine -like "*TsuMIND\$Ten*" }) }
if ($Viec -eq 'mo') {
  $ts = @('--remote-debugging-address=127.0.0.1', "--remote-debugging-port=$Cong", "--user-data-dir=`"$thuMuc`"", '--no-first-run', '--disable-sync', '--disable-extensions')
  if ($An) { $ts += '--headless=new' }
  Start-Process "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe" -ArgumentList ($ts + $Url)
  "da mo: $thuMuc"
} else {
  CuaTa | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Start-Sleep 2
  "con tien trinh: $((CuaTa).Count)"
  if ($Viec -eq 'xoa') {
    if (Test-Path $thuMuc) { Remove-Item $thuMuc -Recurse -Force }
    "con thu muc: $(Test-Path $thuMuc)"
  }
}
