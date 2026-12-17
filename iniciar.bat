@echo off
setlocal
set "PROJECT_DIR=%~dp0"
set "ASTRO_TELEMETRY_DISABLED=1"
cd /d "%PROJECT_DIR%"

where bun >nul 2>&1
if errorlevel 1 (
  echo [ERRO] Bun nao foi encontrado no PATH.
  echo Instale o Bun em https://bun.sh e abra este arquivo novamente.
  pause
  exit /b 1
)

if not exist "node_modules\astro" (
  echo Dependencias ainda nao instaladas. Instalando agora...
  bun install
  if errorlevel 1 (
    echo [ERRO] Nao foi possivel instalar as dependencias. Confira sua conexao e tente novamente.
    pause
    exit /b 1
  )
)

echo Iniciando o Digital Garden em http://127.0.0.1:4321
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:4321' -UseBasicParsing -TimeoutSec 2; if($r.Content -match '<title>.*Digital Garden'){ exit 0 } } catch { exit 1 }; exit 1"
if errorlevel 1 (
  start "Digital Garden - Servidor local" /D "%PROJECT_DIR%" cmd /k bun run dev
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ready=$false; for($i=0;$i -lt 40;$i++){ try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:4321' -UseBasicParsing -TimeoutSec 1; if($r.Content -match '<title>.*Digital Garden'){ $ready=$true; break } } catch { }; Start-Sleep -Milliseconds 500 }; if($ready){ exit 0 } else { exit 1 }"
  if errorlevel 1 (
    echo [ERRO] O servidor nao respondeu em http://127.0.0.1:4321.
    echo Verifique a janela do servidor para ver os detalhes.
    pause
    exit /b 1
  )
)
start "" "http://127.0.0.1:4321"
echo O navegador foi aberto. Mantenha a janela do servidor aberta enquanto usar o jardim.
endlocal
