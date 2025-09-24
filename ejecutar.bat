@echo off
echo ========================================
echo   SISTEMA DE AUTENTICACION - STRATEGY
echo ========================================
echo.
echo Compilando proyecto...
javac -d . src/java/strategy/*.java

if %ERRORLEVEL% EQU 0 (
    echo.
    echo Compilacion exitosa. Ejecutando aplicacion...
    echo.
    java strategy.DemostracionStrategy
) else (
    echo.
    echo Error en la compilacion.
    pause
)