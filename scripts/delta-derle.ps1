# DELTA LAUNCHER - Turkce derleme betigi
# Bu betik, ayni klasordeki DELTA-kaynak.zip dosyasindan:
#   1) Turkce DELTA LAUNCHER'i (tequila-launcher.exe)
#   2) Turkce oyun ici menulu oyun cekirdegini (tequila.exe)
# derler ve BU KLASORU kendi basina calisan bir DELTA kurulumuna cevirir.
# Orijinal Tequila klasorune DOKUNMAZ: oradan yalnizca bilesen dosyalarini
# (DLSS, FSR, shader-replace vb.) kopyalar. Ayarlar ve kayitlar bu klasorde tutulur.
#
# Calistirmak icin: DELTA-DERLE.bat dosyasina cift tiklayin.

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Zip = Join-Path $Root 'DELTA-kaynak.zip'
$Src = Join-Path $Root '_kaynak'
$Orig = 'E:\GTA 6\tekila port'
$BuildId = '0.3.0-tr01'
$RepoFile = Join-Path $Root 'github-depo.txt'

function Baslik($t) { Write-Host ''; Write-Host "=== $t ===" -ForegroundColor Magenta }
function Tamam($t) { Write-Host "  [OK] $t" -ForegroundColor Green }
function Uyari($t) { Write-Host "  [!]  $t" -ForegroundColor Yellow }
function Sor($t) { $c = Read-Host "$t (E/H)"; return ($c -match '^[EeYy]') }
function YoluYenile {
    $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
                [Environment]::GetEnvironmentVariable('Path', 'User')
    $cargoBin = Join-Path $env:USERPROFILE '.cargo\bin'
    if (Test-Path $cargoBin) { $env:Path = "$cargoBin;$env:Path" }
}

Write-Host 'DELTA LAUNCHER - Turkce derleme' -ForegroundColor Cyan
Write-Host "Klasor: $Root"

# ---------------------------------------------------------------- araclar
Baslik 'Gerekli araclar kontrol ediliyor'
YoluYenile
$winget = Get-Command winget -ErrorAction SilentlyContinue

function Kur($ad, $id, $ekArgs) {
    if (-not $winget) { throw "$ad bulunamadi ve winget yok. $ad'i elle kurup betigi tekrar calistirin." }
    if (-not (Sor "$ad kurulu degil. Simdi winget ile kurulsun mu?")) { throw "$ad olmadan derleme yapilamaz." }
    $wa = @('install', '--id', $id, '-e', '--accept-package-agreements', '--accept-source-agreements')
    if ($ekArgs) { $wa += $ekArgs }
    & winget @wa
    YoluYenile
}

# Visual Studio Build Tools (C++ derleyici + Windows SDK + dxc)
$vswhere = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer\vswhere.exe'
$vsOk = $false
if (Test-Path $vswhere) {
    $vsPath = & $vswhere -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath
    if ($vsPath) { $vsOk = $true }
}
$kits = Join-Path ${env:ProgramFiles(x86)} 'Windows Kits\10\bin'
$dxc = $null
if (Test-Path $kits) {
    $dxc = Get-ChildItem $kits -Directory | Sort-Object Name -Descending |
        ForEach-Object { Join-Path $_.FullName 'x64\dxc.exe' } | Where-Object { Test-Path $_ } | Select-Object -First 1
}
if (-not $vsOk -or -not $dxc) {
    Uyari 'Visual Studio Build Tools (C++ + Windows SDK) gerekli. Indirme yaklasik 3-6 GB.'
    Kur 'Visual Studio 2022 Build Tools' 'Microsoft.VisualStudio.2022.BuildTools' @('--override', '--quiet --wait --norestart --add Microsoft.VisualStudio.Workload.VCTools --add Microsoft.VisualStudio.Component.Windows11SDK.22621 --includeRecommended')
    $dxc = Get-ChildItem $kits -Directory | Sort-Object Name -Descending |
        ForEach-Object { Join-Path $_.FullName 'x64\dxc.exe' } | Where-Object { Test-Path $_ } | Select-Object -First 1
    if (-not $dxc) { throw 'dxc.exe hala bulunamadi. Visual Studio Installer ile "Windows 11 SDK" bilesenini ekleyin.' }
}
$env:DXC = $dxc
Tamam "C++ derleyici ve dxc: $dxc"

if (-not (Get-Command rustup -ErrorAction SilentlyContinue)) {
    Kur 'Rust (rustup)' 'Rustlang.Rustup' $null
}
Tamam 'Rust kurulu'

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Kur 'Node.js' 'OpenJS.NodeJS.LTS' $null
}
$nodeMajor = [int]((node --version).TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 22) { Uyari "Node.js $nodeMajor bulundu, 22 veya ustu oneriliyor." }
Tamam "Node.js $(node --version)"


# ---------------------------------------------------------------- kaynak
Baslik 'Kaynak kod aciliyor'
if (-not (Test-Path $Zip)) { throw "DELTA-kaynak.zip bulunamadi: $Zip" }
if (Test-Path $Src) {
    Uyari 'Eski _kaynak klasoru var, ustune yaziliyor (derleme onbellegi korunur).'
}
Expand-Archive -Path $Zip -DestinationPath $Src -Force
Tamam "Kaynak: $Src"

$env:TEQUILA_BUILD_ID = $BuildId

# Otomatik guncelleme: launcher bu GitHub deposunun Releases sayfasini kontrol eder
$Repo = if (Test-Path $RepoFile) { (Get-Content $RepoFile -Raw).Trim() } else { '' }
while ($Repo -notmatch '^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$') {
    $Repo = (Read-Host 'Guncellemelerin gelecegi GitHub deposu (ornek: kullaniciadi/delta-launcher)').Trim()
}
Set-Content -Encoding ASCII $RepoFile $Repo
$env:TEQUILA_UPDATE_REPO = $Repo
Tamam "Otomatik guncelleme deposu: github.com/$Repo"

# ---------------------------------------------------------------- launcher
Baslik 'DELTA LAUNCHER derleniyor (5-15 dk)'
Push-Location (Join-Path $Src 'launcher')
try {
    # pnpm yerine npm: pnpm 11 esbuild kurulum betigini engelliyor
    $conf = 'src-tauri\tauri.conf.json'
    (Get-Content -Raw $conf).Replace('"pnpm build"', '"npm run build"').Replace('"pnpm dev"', '"npm run dev"') |
        ForEach-Object { [IO.File]::WriteAllText((Resolve-Path $conf), $_, (New-Object Text.UTF8Encoding($false))) }
    if (Test-Path 'node_modules') { Remove-Item 'node_modules' -Recurse -Force }
    npm ci --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw 'npm ci basarisiz.' }
    npx tauri build --no-bundle
    if ($LASTEXITCODE -ne 0) { throw 'Launcher derlemesi basarisiz.' }
} finally { Pop-Location }
$newLauncher = Join-Path $Src 'launcher\src-tauri\target\release\tequila-launcher.exe'
if (-not (Test-Path $newLauncher)) { throw "Derlenen launcher bulunamadi: $newLauncher" }
Tamam 'Launcher derlendi'

# ---------------------------------------------------------------- cekirdek
Baslik 'Oyun cekirdegi (tequila.exe) derleniyor - UZUN SURER (20-60 dk)'
Push-Location $Src
try {
    # Fat LTO ve codegen-units=1 zaten Cargo.toml [profile.release] icinde
    $env:RUSTFLAGS = '-C target-cpu=x86-64-v3'
    cargo build --release --locked --bin tequila
    if ($LASTEXITCODE -ne 0) { throw 'Oyun cekirdegi derlemesi basarisiz.' }
} finally {
    Remove-Item Env:RUSTFLAGS -ErrorAction SilentlyContinue
    Pop-Location
}
$newCore = Join-Path $Src 'target\release\tequila.exe'
if (-not (Test-Path $newCore)) { throw "Derlenen tequila.exe bulunamadi: $newCore" }
Tamam 'Oyun cekirdegi derlendi'

# ---------------------------------------------------------------- yerlestir
Baslik 'DELTA klasoru hazirlaniyor (orijinal Tequila klasorune dokunulmaz)'
while (-not (Test-Path (Join-Path $Orig 'tequila.exe'))) {
    $Orig = Read-Host 'Orijinal Tequila klasorunun yolunu yazin (tequila.exe olan klasor)'
}
Tamam "Bilesenler buradan KOPYALANACAK (degistirilmeden): $Orig"
foreach ($d in 'D3D12', 'dlss', 'dlss-int8', 'fsr', 'mfg', 'streamline', 'xess', 'shader-replace', 'licenses', 'mods') {
    $from = Join-Path $Orig $d
    if (Test-Path $from) { Copy-Item $from (Join-Path $Root $d) -Recurse -Force }
}
foreach ($f in 'SDL3.dll', 'LICENSE', 'LICENSE.txt') {
    $from = Join-Path $Orig $f
    if (Test-Path $from) { Copy-Item $from $Root -Force }
}
if (Get-Process -Name 'tequila-launcher' -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$Root*" }) {
    Read-Host 'DELTA LAUNCHER acik. Kapatip Enter''a basin'
}
Copy-Item $newLauncher (Join-Path $Root 'tequila-launcher.exe') -Force
Copy-Item $newCore (Join-Path $Root 'tequila.exe') -Force
Tamam 'Turkce tequila-launcher.exe ve tequila.exe bu klasore kondu'

# Tasinabilir mod: launcher-config.json exe'nin yaninda olunca launcher tum
# ayarlarini, kayitlari ve shader onbellegini BU klasorde tutar.
$cfgPath = Join-Path $Root 'launcher-config.json'
$dataDir = Join-Path $Root 'data'
$cacheDir = Join-Path $Root 'cache'
if (-not (Test-Path $cfgPath)) {
    $oldCfgPath = Join-Path $env:APPDATA 'app.tequila.launcher\launcher-config.json'
    if (Test-Path $oldCfgPath) {
        $cfg = Get-Content -Raw $oldCfgPath | ConvertFrom-Json
        $oldData = $cfg.paths.dataDir
        # Kayitlari ve settings.ini'yi KOPYALA (orijinaller yerinde kalir)
        if ($oldData -and (Test-Path $oldData)) {
            New-Item -ItemType Directory -Force -Path $dataDir | Out-Null
            Get-ChildItem $oldData -Force | Where-Object { $_.Name -ne 'cache' } |
                Copy-Item -Destination $dataDir -Recurse -Force
            Tamam 'Kayitlar ve ayarlar DELTA klasorune kopyalandi'
        }
        if ($cfg.paths.bindings -and $oldData -and ($cfg.paths.bindings -like "$oldData*")) {
            $cfg.paths.bindings = $cfg.paths.bindings.Replace($oldData, $dataDir)
        }
        $cfg.paths.larpExe = Join-Path $Root 'tequila.exe'
        $cfg.paths.dataDir = $dataDir
        $cfg.paths.cacheDir = $cacheDir
        $cfg.paths.shaderReplace = ''
        [IO.File]::WriteAllText($cfgPath, ($cfg | ConvertTo-Json -Depth 20), (New-Object Text.UTF8Encoding($false)))
        Tamam 'Ayarlar orijinal Tequila''dan alinip DELTA''ya uyarlandi'
    } else {
        '{}' | Set-Content -Encoding ASCII $cfgPath
        Uyari 'Orijinal ayar bulunamadi; ilk acilista oyun klasorunu secmeniz istenecek.'
    }
}

# Masaustu kisayolu
try {
    $desktop = [Environment]::GetFolderPath('Desktop')
    $ws = New-Object -ComObject WScript.Shell
    $lnk = $ws.CreateShortcut((Join-Path $desktop 'DELTA LAUNCHER.lnk'))
    $lnk.TargetPath = Join-Path $Root 'tequila-launcher.exe'
    $lnk.WorkingDirectory = $Root
    $lnk.IconLocation = (Join-Path $Root 'tequila-launcher.exe') + ',0'
    $lnk.Save()
    Tamam 'Masaustune "DELTA LAUNCHER" kisayolu eklendi'
} catch { Uyari 'Kisayol olusturulamadi (onemli degil).' }

# ---------------------------------------------------------------- paket
Baslik 'GitHub Release paketi hazirlaniyor'
$PaketDir = Join-Path $Root '_paket'
$Stage = Join-Path $PaketDir 'icerik'
if (Test-Path $PaketDir) { Remove-Item $PaketDir -Recurse -Force }
New-Item -ItemType Directory -Force -Path (Join-Path $Stage 'shader-replace'), (Join-Path $Stage 'scripts'), (Join-Path $Stage 'licenses') | Out-Null
Copy-Item $newCore (Join-Path $Stage 'tequila.exe')
Copy-Item $newLauncher (Join-Path $Stage 'tequila-launcher.exe')
foreach ($f in 'LICENSE', 'README.md', 'CHANGELOG.md') { Copy-Item (Join-Path $Src $f) $Stage }
Copy-Item (Join-Path $Src 'scripts\get-runtimes.ps1') (Join-Path $Stage 'scripts')
Copy-Item (Join-Path $Src 'crates\larp-gpu\d3d12ma\LICENSE.txt') (Join-Path $Stage 'licenses\D3D12MA-LICENSE.txt')
Copy-Item (Join-Path $Src 'crates\larp-gpu\d3d12ma\NOTICES.txt') (Join-Path $Stage 'licenses\D3D12MA-NOTICES.txt')
Copy-Item (Join-Path $Src 'crates\larp-ultrawide\CREDITS.txt') (Join-Path $Stage 'licenses\VI-Ultrawide-CREDITS.txt')
# Derlenen shader'lar (emekliye ayrilanlar haric, resmi paketleme betigi gibi)
$rs = Get-Content -Raw (Join-Path $Src 'crates\larp-gpu\src\shader_replace.rs')
$m = [regex]::Match(($rs -replace '(?m)//.*$', ''), '(?ms)^[ \t]*const RETIRED:\s*&\[&str\]\s*=\s*&\[(.*?)\];')
$retired = @()
if ($m.Success) { $retired = [regex]::Matches($m.Groups[1].Value, '"([^"]+)"') | ForEach-Object { $_.Groups[1].Value } }
$shOut = Join-Path $Src 'target\shader-replace'
$shCount = 0
Get-ChildItem $shOut -File | Where-Object {
    $_.Name -match '^[0-9a-f]{16}\.(compute|pixel|vertex|mesh)\.(dxil|views|interface|cbvs|srvs|tsrvs|tuavs)$' -and
    ($retired -notcontains ($_.Name -replace '\.[^.]+$', ''))
} | ForEach-Object { Copy-Item $_.FullName (Join-Path $Stage 'shader-replace'); $shCount++ }
if ($shCount -eq 0) { throw "Derlenen shader bulunamadi: $shOut" }
$ZipOut = Join-Path $PaketDir 'tequila-win64.zip'
Add-Type -AssemblyName System.IO.Compression.FileSystem
# Girdi adlari '/' ile yazilir (PowerShell 5'in CreateFromDirectory'si '\' kullanir)
Add-Type -AssemblyName System.IO.Compression
$za = [IO.Compression.ZipFile]::Open($ZipOut, [IO.Compression.ZipArchiveMode]::Create)
try {
    Get-ChildItem $Stage -File -Recurse | ForEach-Object {
        $rel = $_.FullName.Substring($Stage.Length + 1).Replace('\', '/')
        [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($za, $_.FullName, $rel, [IO.Compression.CompressionLevel]::Optimal)
    }
} finally { $za.Dispose() }
$hash = (Get-FileHash -Algorithm SHA256 $ZipOut).Hash.ToLowerInvariant()
Set-Content -Encoding ASCII (Join-Path $PaketDir 'SHA256SUMS.txt') "$hash  tequila-win64.zip"
Remove-Item $Stage -Recurse -Force
Tamam "Paket: _paket\tequila-win64.zip ($shCount shader) + SHA256SUMS.txt"
Write-Host "  GitHub'da surum etiketi: v$BuildId  (bu iki dosyayi Release'e ekleyin)" -ForegroundColor Cyan

Baslik 'Bitti'
Write-Host 'DELTA LAUNCHER hazir. Ilk acilista PC Kurulumu > Shader''lari Hazirla adimini bir kez calistirin.' -ForegroundColor Cyan
Write-Host 'Orijinal Tequila klasorunuz hic degistirilmedi; ikisini ayri ayri kullanabilirsiniz.'
Write-Host 'Derleme dosyalari _kaynak klasorunde (birkac GB). Isiniz bitince silebilirsiniz.'
Read-Host 'Kapatmak icin Enter'
