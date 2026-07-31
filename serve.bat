@echo off
set PHP_DIR=%LOCALAPPDATA%\Microsoft\WinGet\Packages\PHP.PHP.8.4_Microsoft.Winget.Source_8wekyb3d8bbwe

echo Usando PHP:
"%PHP_DIR%\php.exe" -v
echo.
echo Abrindo Laravel em http://127.0.0.1:8000
echo Para parar o servidor, pressione CTRL+C.
echo.
"%PHP_DIR%\php.exe" artisan serve --host=127.0.0.1 --port=8000
