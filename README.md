# 🇮🇹 VladX

**VladX** è un linguaggio di programmazione moderno con **sintassi italiana**, progettato per essere potente, leggibile e completo. Include un interprete robusto, una libreria standard (StdLib) estesa e un package manager dedicato (**VladPM**).

---

## 🚀 Installazione

Puoi installare VladX in due modi:

### Metodo 1: NPM (Consigliato)
Se hai Node.js installato:
```bash
npm install -g vladx
```

### Metodo 2: Script di installazione
```bash
chmod +x install.sh
./install.sh
```

---

## 🛠️ Utilizzo CLI

- `vladx` - Avvia il REPL interattivo.
- `vladx programma.vx` - Esegue un file VladX.
- `vladx ast programma.vx` - Mostra l'Abstract Syntax Tree.
- `vladx lex programma.vx` - Mostra i token analizzati.

---

## 📝 Sintassi in breve

### Variabili e Costanti
```javascript
variabile nome = "Vlad";
costante PI = 3.14;
```

### Controllo del Flusso
```javascript
se (x > 10) {
    stampa("Maggiore di 10");
} altrimenti {
    stampa("Minore o uguale a 10");
}

per (variabile i = 0; i < 5; i++) {
    stampa(i);
}

mentre (condizione) { ... }
```

### Funzioni e Arrow Functions
```javascript
funzione saluta(nome) {
    ritorna "Ciao, " + nome;
}

costante somma = (a, b) => a + b;
```

### Gestione Errori (Try/Catch)
```javascript
prova {
    lancia "Ops!";
} cattura (err) {
    stampa("Errore: " + err);
} finalmente {
    stampa("Fine.");
}
```

---

## 📦 Sistema Moduli

Dividi il tuo codice in più file:

```javascript
// math.vx
esporta costante PI = 3.14;
esporta funzione doppia(n) { ritorna n * 2; }

// app.vx
importa { PI, doppia } da "./math.vx";
stampa(doppia(PI));
```

---

## 📚 Libreria Standard (StdLib)

VladX include moduli nativi potenti:

- **`Archivio`**: `leggi`, `scrivi`, `esiste`, `elimina`.
- **`Sistema`**: `esegui` (shell), `argomenti`, `piattaforma`, `esci`.
- **`Rete`**: `chiama` (HTTP GET), `server` (Crea server web).

---

## 📦 VladPM (Package Manager)

VladPM è il gestore di pacchetti ufficiale per VladX.

- `vladpm init` - Inizializza un nuovo progetto (`vladx.json`).
- `vladpm install <nome>` - Installa un pacchetto dal registry.
- `vladpm publish` - Pubblica il tuo pacchetto.
- `vladpm start` / `vladpm run <script>` - Esegue gli script definiti nel progetto.

---

## 🌟 Esempi

Trovi molti esempi nella cartella `examples/`:
- `test_eccezioni.vx` - Test try/catch.
- `test_stdlib_fs.vx` - Test File System.
- `test_stdlib_rete.vx` - Test HTTP e Server.
- `moduli/` - Esempio di sistema a moduli.

---

Creato con ❤️ per la comunità italiana.
