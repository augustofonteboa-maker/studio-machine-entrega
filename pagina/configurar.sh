#!/bin/sh
# Ajusta a página do Studio Machine para o domínio novo e liga os botões ao checkout da Hubla.
# Uso (dentro desta pasta "pagina"):
#   sh configurar.sh https://SEUDOMINIO.com.br/studio-machine https://pay.hub.la/CODIGO-DA-OFERTA
# 1º endereço: onde a página vai ficar no ar (sem barra no fim).
# 2º endereço (opcional): o link do checkout da Hubla. Sem ele, os botões só descem até a oferta.
set -e
cd "$(dirname "$0")"
[ -n "$1" ] || { echo "Falta o endereço da página. Ex.: sh configurar.sh https://seudominio.com.br/studio-machine https://pay.hub.la/XXXX"; exit 1; }
DOM="${1%/}/"
ANTIGO="https://augustofonteboa-maker.github.io/studio-machine/"
cp index.html index.antes-de-configurar.html
python3 - "$DOM" "$ANTIGO" "${2:-}" <<'PY'
import sys
dom, antigo, chk = sys.argv[1], sys.argv[2], sys.argv[3]
s = open('index.html', encoding='utf-8').read()
n = s.count(antigo)
s = s.replace(antigo, dom)
if chk:
    a = "checkout: '',"
    if a not in s:
        sys.exit('Não achei a linha do checkout vazia (já estava preenchida?). Nada foi trocado nela.')
    s = s.replace(a, "checkout: '" + chk + "',", 1)
open('index.html', 'w', encoding='utf-8').write(s)
print('Endereços trocados:', n, '| checkout:', chk or '(vazio: botões levam até a oferta)')
PY
echo "Pronto. Cópia do original em index.antes-de-configurar.html (pode apagar depois)."
