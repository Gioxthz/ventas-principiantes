# Instala/repara el editor de video de Frío Urbano SIN administrador y compatible con
# el Control inteligente de aplicaciones (solo binarios firmados + WASM).
# Uso: powershell -ExecutionPolicy Bypass -File instalar.ps1
$ErrorActionPreference = 'Stop'
$src  = $PSScriptRoot
$dest = '%USERPROFILE%\editor-tools'
$node = "$env:LOCALAPPDATA\Programs\nodejs"
$py   = "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe"

# 1) Node.js LTS portable (por usuario)
if (-not (Test-Path "$node\node.exe")) {
  $v = ((Invoke-RestMethod https://nodejs.org/dist/index.json) | Where-Object { $_.lts } | Select-Object -First 1).version
  $zip = "$env:TEMP\node-$v.zip"
  Invoke-WebRequest "https://nodejs.org/dist/$v/node-$v-win-x64.zip" -OutFile $zip -UseBasicParsing
  Expand-Archive $zip "$env:TEMP\node-x" -Force
  Move-Item "$env:TEMP\node-x\node-$v-win-x64" $node; Remove-Item $zip
}
$up = [Environment]::GetEnvironmentVariable('Path', 'User')
if ($up -notlike "*$node*") { [Environment]::SetEnvironmentVariable('Path', ($up.TrimEnd(';') + ";$node"), 'User') }
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')

# 2) Python oficial (firmado) por usuario + yt-dlp
if (-not (Test-Path $py)) {
  winget install --id Python.Python.3.12 -e --silent --scope user --accept-package-agreements --accept-source-agreements --disable-interactivity --override "/quiet InstallAllUsers=0 PrependPath=1 Include_launcher=0 Include_test=0"
}
& $py -m pip install --user -q --disable-pip-version-check --no-warn-script-location -U yt-dlp

# 3) Scripts + dependencias de Node
New-Item -ItemType Directory -Force $dest, "$dest\assets" | Out-Null
Copy-Item "$src\ffmpeg.mjs", "$src\whisper.mjs", "$src\subs-ass.mjs", "$src\package.json" $dest -Force
Copy-Item "$src\stubs" $dest -Recurse -Force
Push-Location $dest
& npm install --no-fund --no-audit
# 4) sharp está bloqueado por Windows -> stub (obligatorio tras cada npm install)
$n = 'node_modules\@huggingface\transformers\node_modules\sharp'
if (Test-Path $n) { Remove-Item $n -Recurse -Force }
New-Item -ItemType Directory -Force (Split-Path $n) | Out-Null
Copy-Item 'stubs\sharp' $n -Recurse
Copy-Item C:\Windows\Fonts\arial.ttf, C:\Windows\Fonts\arialbd.ttf assets\ -Force
Pop-Location

# 5) Carpetas de trabajo
foreach ($d in 'Videos crudos', 'Referencias', 'Exports') { New-Item -ItemType Directory -Force "%USERPROFILE%\Editor de IA\$d" | Out-Null }

# 6) Prueba
Push-Location $dest
& node ffmpeg.mjs -f lavfi -i testsrc=duration=1:size=360x640 -pix_fmt yuv420p _prueba.mp4
& $py -m yt_dlp --version
Remove-Item _prueba.mp4 -ErrorAction SilentlyContinue
Pop-Location
Write-Host 'Listo. Whisper descarga su modelo la primera vez que se usa (node whisper.mjs archivo).'
