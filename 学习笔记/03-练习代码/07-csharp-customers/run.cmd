@echo off
setlocal
pushd "%~dp0"
dotnet "portable\CustomerLab.dll" %*
set "result=%errorlevel%"
popd
exit /b %result%
