@echo off
echo Verificando status do .env no Git...
echo ======================================
echo.
git status
echo.
echo ======================================
echo.
echo Verificando se .env está sendo rastreado:
git ls-files | grep .env
echo.
echo ======================================
echo.
echo Se .env aparecer na lista acima, precisamos removê-lo do tracking.
echo Se não aparecer, está seguro para commit/push.