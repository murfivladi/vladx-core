#!/bin/bash

# VladX & VladPM Global Installer
# 🇮🇹 Script di installazione completa per VladX

set -e

echo "🚀 Inizio installazione VladX..."

# 1. Installazione NVM if not present
if [ -z "$NVM_DIR" ]; then
    echo "📦 Installazione NVM (Node Version Manager)..."
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
    
    # Load nvm for current session
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
else
    echo "✅ NVM già installato."
fi

# 2. Installazione Node.js (Ultima versione)
echo "🌐 Installazione dell'ultima versione di Node.js..."
nvm install node
nvm use node

# 3. Installazione VladX
echo "🛠️ Installazione globale di VladX e VladPM dal registry NPM..."

npm install -g vladx

echo ""
echo "✅ Installazione completata con successo!"
echo "Node.js: $(node -v)"
echo "NPM: $(npm -v)"
echo ""
echo "Puoi ora usare i comandi:"
echo "  vladx"
echo "  vladpm"
echo ""
echo "🇮🇹 Buona programmazione con VladX!"
