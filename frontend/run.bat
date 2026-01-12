@echo off
REM -----------------------------------------------------------------
REM  run.bat  – package Angular dist into a WAR
REM  Place this file next to your “tableau-final” folder
REM -----------------------------------------------------------------

REM ---- configuration ------------------------------------------------
set "APP_DIR=%~dp0tableau-final"
set "DIST_DIR=%APP_DIR%\dist"
set "WAR_NAME=tableau-final.war"
set "STAGING=%TEMP%\tableau_final_staging"

REM ---- clean staging folder ----------------------------------------
if exist "%STAGING%" rmdir /s /q "%STAGING%"
mkdir "%STAGING%"

REM ---- copy Angular build output -----------------------------------
xcopy "%DIST_DIR%\*" "%STAGING%\" /s /e /y /i >nul

REM ---- ensure WAR looks like a Java-webapp --------------------------
mkdir "%STAGING%\WEB-INF" 2>NUL
REM If you have a custom web.xml, copy it here:
REM copy "%APP_DIR%\deploy\web.xml" "%STAGING%\WEB-INF\" /y

REM ---- build the WAR ------------------------------------------------
echo.
echo Packaging %WAR_NAME% ...
if exist "%WAR_NAME%" del "%WAR_NAME%"
"%JAVA_HOME%\bin\jar.exe" -cf "%WAR_NAME%" -C "%STAGING%" .
if errorlevel 1 (
    echo Failed – make sure JAVA_HOME points to a JDK with jar.exe
    goto :eof
)

REM ---- tidy up ------------------------------------------------------
rmdir /s /q "%STAGING%"

echo Done!  %WAR_NAME% is ready.
pause
