@echo off
REM Script para iniciar a aplicação Angular Full-Stack

echo.
echo ====================================
echo Avaliacao Angular Full-Stack
echo Gerenciador de Alunos e Escolas
echo ====================================
echo.

echo Escolha o que deseja fazer:
echo 1) Executar apenas a API .NET
echo 2) Executar apenas o Angular
echo 3) Executar ambos (requer 2 terminais)
echo.

set /p choice="Digite sua opcao (1, 2 ou 3): "

if "%choice%"=="1" (
    echo.
    echo Iniciando API .NET...
    cd api-alunos
    echo.
    echo Executando: dotnet run
    echo.
    dotnet run
) else if "%choice%"=="2" (
    echo.
    echo Iniciando Aplicacao Angular...
    cd angular-alunos
    echo.
    echo Executando: npm start
    echo.
    npm start
) else if "%choice%"=="3" (
    echo.
    echo Para executar ambos, abra dois terminais:
    echo.
    echo Terminal 1 - API .NET:
    echo   cd api-alunos
    echo   dotnet run
    echo.
    echo Terminal 2 - Angular:
    echo   cd angular-alunos
    echo   npm start
    echo.
    pause
) else (
    echo Opcao invalida!
)

pause
