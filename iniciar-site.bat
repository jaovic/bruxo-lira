@echo off
cd /d "%~dp0"
title Bruxo Lira - servidor local
where npm >/dev/null 2>/dev/null || (echo Node.js nao encontrado. Instale a versao LTS em https://nodejs.org e rode de novo. & pause & exit /b 1)
if not exist node_modules (
  echo Instalando dependencias...
  call npm install || (echo Falha no npm install. & pause & exit /b 1)
)
echo Abrindo em http://localhost:3000
call npm run dev
pause
