@echo off
chcp 65001 >nul
echo ========================================
echo QuickNote 发布脚本
echo ========================================

echo.
echo [1/4] 清理旧文件...
if exist publish rmdir /s /q publish
mkdir publish\framework-dependent
mkdir publish\self-contained

echo.
echo [2/4] 发布轻量版 (依赖框架)...
dotnet publish src\QuickNote -c Release -r win-x64 --no-self-contained -o publish\framework-dependent -p:PublishSingleFile=true --nologo
if errorlevel 1 (
    echo 轻量版发布失败！
    pause
    exit /b 1
)

echo.
echo [3/4] 发布完整版 (自包含)...
dotnet publish src\QuickNote -c Release -r win-x64 --self-contained -o publish\self-contained -p:PublishSingleFile=true --nologo
if errorlevel 1 (
    echo 完整版发布失败！
    pause
    exit /b 1
)

echo.
echo [4/4] 发布启动器...
dotnet publish src\QuickNoteLauncher -c Release -o publish --nologo
if errorlevel 1 (
    echo 启动器发布失败！
    pause
    exit /b 1
)

echo.
echo ========================================
echo 发布完成！
echo ========================================
echo.
echo 文件结构：
echo   publish\QuickNote.exe          - 启动器 (5MB)
echo   publish\framework-dependent\   - 轻量版 (~5MB)
echo   publish\self-contained\        - 完整版 (~147MB)
echo.
echo 启动器会自动检测.NET 8运行时，选择合适的版本启动。
echo.

:: 显示文件大小
for %%f in (publish\QuickNote.exe) do echo 启动器大小: %%~zf bytes
for %%f in (publish\framework-dependent\QuickNote.dll) do echo 轻量版大小: %%~zf bytes
for %%f in (publish\self-contained\QuickNote.exe) do echo 完整版大小: %%~zf bytes

echo.
pause
