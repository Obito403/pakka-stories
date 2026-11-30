<#
.SYNOPSIS
  One-time native Windows setup for the Pakka Stories video skill (no WSL, no Bash).

.DESCRIPTION
  1. Installs Node.js LTS, Python 3.12 and FFmpeg with winget (skips anything already installed).
  2. Installs the Python packages the tools need (numpy, scipy, pillow, psutil) for the current user.
  3. Installs the bundled Noto Sans Tamil / Noto Sans fonts for the current user (no admin rights).
  4. Copies the skill to %USERPROFILE%\.claude\skills\pakka-stories-video (an existing copy is backed up, never overwritten).
  5. Creates the working Remotion project at %USERPROFILE%\PakkaStories\Videos (never overwrites an existing one) and runs npm ci.
  6. Optionally prepares the Shorts cartoon kit runtime (Playwright + Chromium).
  7. Runs tools\verify.py (clean-compile check).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\setup.ps1
  powershell -ExecutionPolicy Bypass -File .\setup.ps1 -ProjectDir D:\PakkaStories\Videos -SkipShorts
#>
[CmdletBinding()]
param(
  [string]$ProjectDir = (Join-Path $env:USERPROFILE 'PakkaStories\Videos'),
  [string]$SkillName = 'pakka-stories-video',
  [switch]$SkipWinget,
  [switch]$SkipShorts,
  [switch]$NoSkillInstall
)
$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
function Step($m) { Write-Host "`n==> $m" -ForegroundColor Cyan }
function Ok($m)   { Write-Host "    OK  $m" -ForegroundColor Green }
function Warn($m) { Write-Host "    !!  $m" -ForegroundColor Yellow }

if ($env:OS -ne 'Windows_NT') { throw 'This script is for native Windows 10/11. On macOS/Linux install node, python3 and ffmpeg with your package manager.' }

function Refresh-Path {
  $m = [Environment]::GetEnvironmentVariable('Path', 'Machine'); $u = [Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = ($m, $u | Where-Object { $_ }) -join ';'
}
function Have($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }

# ---------------------------------------------------------------- 1. tools via winget
Step 'Tools (winget)'
if (-not $SkipWinget) {
  if (-not (Have 'winget')) { throw 'winget not found. Install "App Installer" from the Microsoft Store, then re-run.' }
  $pkgs = @(
    @{ id = 'OpenJS.NodeJS.LTS'; test = 'node' },
    @{ id = 'Python.Python.3.12'; test = 'python' },
    @{ id = 'Gyan.FFmpeg';       test = 'ffmpeg' }
  )
  foreach ($p in $pkgs) {
    $present = Have $p.test
    if ($p.test -eq 'python' -and $present) {
      # the Microsoft Store alias "python" opens the Store instead of running Python
      $present = ((& python -c "print(1)" 2>$null) -eq '1')
    }
    if ($present) { Ok "$($p.test) already installed"; continue }
    Write-Host "    installing $($p.id) ..."
    winget install --id $p.id -e --silent --accept-package-agreements --accept-source-agreements --scope user
    if ($LASTEXITCODE -ne 0) { winget install --id $p.id -e --silent --accept-package-agreements --accept-source-agreements }
    Refresh-Path
  }
}
Refresh-Path
foreach ($t in 'node', 'npm', 'python', 'ffmpeg', 'ffprobe') {
  if (-not (Have $t)) { throw "$t is still not on PATH. Close this window, open a new PowerShell and run setup.ps1 again." }
}
$nodeVer = [version]((& node -p 'process.versions.node').Trim())
if ($nodeVer -lt [version]'22.6.0') { Warn "Node $nodeVer found; the Shorts kit needs 22.6+. Run: winget upgrade OpenJS.NodeJS.LTS" } else { Ok "Node $nodeVer" }
Ok ((& python --version) 2>&1)
Ok (((& ffmpeg -hide_banner -version) | Select-Object -First 1))

# UTF-8 for Python everywhere (Tamil SRT/JSON), and the project location for the skill
[Environment]::SetEnvironmentVariable('PYTHONUTF8', '1', 'User'); $env:PYTHONUTF8 = '1'
[Environment]::SetEnvironmentVariable('PAKKA_HOME', $ProjectDir, 'User'); $env:PAKKA_HOME = $ProjectDir
Ok "PYTHONUTF8=1 and PAKKA_HOME=$ProjectDir set for your user"

# ---------------------------------------------------------------- 2. python packages
Step 'Python packages'
& python -m pip install --user --upgrade --disable-pip-version-check numpy scipy pillow psutil fonttools
if ($LASTEXITCODE -ne 0) { throw 'pip install failed (see above).' }
$raqm = (& python -c "from PIL import features;print(features.check('raqm'))").Trim()
if ($raqm -eq 'True') { Ok 'Pillow with RAQM text shaping (exact Tamil widths)' } else { Warn 'Pillow has no RAQM: text-widths.py will warn; Tamil widths may be off a few %.' }

# ---------------------------------------------------------------- 3. fonts (per user, no admin)
Step 'Fonts'
$fontSrc = Join-Path $Here 'engine\public\fonts'
$fontDst = Join-Path $env:LOCALAPPDATA 'Microsoft\Windows\Fonts'
$reg = 'HKCU:\Software\Microsoft\Windows NT\CurrentVersion\Fonts'
New-Item -ItemType Directory -Force -Path $fontDst | Out-Null
if (-not (Test-Path $reg)) { New-Item -Path $reg -Force | Out-Null }
Get-ChildItem $fontSrc -Filter *.ttf | ForEach-Object {
  $target = Join-Path $fontDst $_.Name
  if (-not (Test-Path $target)) { Copy-Item $_.FullName $target }
  $face = ($_.BaseName -replace '-', ' ') + ' (TrueType)'
  New-ItemProperty -Path $reg -Name $face -Value $target -PropertyType String -Force | Out-Null
  Ok $_.Name
}

# ---------------------------------------------------------------- 4. skill install
$skillDir = Join-Path $env:USERPROFILE ".claude\skills\$SkillName"
if (-not $NoSkillInstall) {
  Step "Skill -> $skillDir"
  if ((Resolve-Path $Here).Path -ne $skillDir) {
    if (Test-Path $skillDir) {
      $bak = "$skillDir.backup-" + (Get-Date -Format 'yyyyMMdd-HHmmss')
      Move-Item $skillDir $bak; Warn "existing skill backed up to $bak"
    }
    New-Item -ItemType Directory -Force -Path $skillDir | Out-Null
    robocopy $Here $skillDir /E /NFL /NDL /NJH /NJS /NP /XD node_modules .git | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }
    $global:LASTEXITCODE = 0
    Ok 'skill installed'
  } else { Ok 'running from the installed skill folder' }
}

# ---------------------------------------------------------------- 5. working project
Step "Remotion project -> $ProjectDir"
if (Test-Path (Join-Path $ProjectDir 'package.json')) {
  Ok 'project already exists: left untouched (completed videos are protected)'
} else {
  New-Item -ItemType Directory -Force -Path $ProjectDir | Out-Null
  robocopy (Join-Path $Here 'engine') $ProjectDir /E /NFL /NDL /NJH /NJS /NP /XD node_modules | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }
  $global:LASTEXITCODE = 0
  foreach ($d in 'out', 'build\chunks') { New-Item -ItemType Directory -Force -Path (Join-Path $ProjectDir $d) | Out-Null }
  Ok 'engine copied'
}
Push-Location $ProjectDir
try {
  if (-not (Test-Path 'node_modules\remotion')) {
    & npm ci --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { Warn 'npm ci failed; trying npm install'; & npm install --no-audit --no-fund; if ($LASTEXITCODE -ne 0) { throw 'npm install failed' } }
  }
  & npx remotion browser ensure
  Ok 'Remotion + headless Chrome ready'
} finally { Pop-Location }
# tsc for verify.py inside the installed skill copy
$skillEngine = Join-Path $(if ($NoSkillInstall) { $Here } else { $skillDir }) 'engine'
if (-not (Test-Path (Join-Path $skillEngine 'node_modules'))) {
  cmd /c mklink /J "$(Join-Path $skillEngine 'node_modules')" "$(Join-Path $ProjectDir 'node_modules')" | Out-Null
}

# ---------------------------------------------------------------- 6. Shorts kit runtime
if (-not $SkipShorts) {
  Step 'Shorts kit runtime (Playwright + Chromium, one time)'
  $rt = Join-Path $(if ($NoSkillInstall) { $Here } else { $skillDir }) 'shorts\cartoon-kit\kit\runtime'
  Push-Location $rt
  try {
    if (-not (Test-Path 'node_modules\playwright')) { & npm install --no-audit --no-fund; if ($LASTEXITCODE -ne 0) { throw 'npm install (Shorts runtime) failed' } }
    & npx playwright install chromium
    Ok 'Shorts runtime ready'
  } finally { Pop-Location }
}

# ---------------------------------------------------------------- 7. verify
Step 'Clean-compile check'
& python (Join-Path $(if ($NoSkillInstall) { $Here } else { $skillDir }) 'tools\verify.py')
if ($LASTEXITCODE -ne 0) { throw 'verify.py reported failures (see above).' }

Write-Host "`nSETUP COMPLETE" -ForegroundColor Green
Write-Host "  Skill:   $skillDir"
Write-Host "  Project: $ProjectDir"
Write-Host "  Optional one-time style calibration: python `"$skillDir\tools\calibrate_ref.py`" <reference.mp4>"
Write-Host "  Open a NEW terminal (so PATH/PAKKA_HOME apply), cd to the project, start Claude Code and send a voice-over + SRT."
