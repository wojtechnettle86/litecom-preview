@echo off
cd /d "%~dp0"
echo Litecom - mistni testovaci verze
echo V prohlizeci otevrete http://127.0.0.1:4186/review/index.html
echo Okno nechte bezet. Pro ukonceni stisknete Ctrl+C.
node tools\server.cjs
pause
