# Demo API per Streaming

Questo progetto ti aiuta a capire come funzionano le API nel contesto di un sito di streaming.

## Cosa sono le API?

Le **API (Application Programming Interface)** sono interfacce che permettono a diverse applicazioni di comunicare tra loro. Nel nostro caso:

- **VixSrc API**: Fornisce i link per lo streaming dei film
- **TMDB API**: Fornisce informazioni sui film (titoli, descrizioni, poster)

## Come funziona questo demo

### 1. Ricerca Film
```javascript
// Esempio di chiamata API per cercare film
const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`);
const data = await response.json();
```

### 2. Caricamento nel Player
```javascript
// Carica un film specifico nel player VixSrc
const vixUrl = `https://vixsrc.to/movie/${movieId}?lang=it&autoplay=false`;
iframe.src = vixUrl;
```

## Struttura del Progetto

```
Sito Streaming/
├── index.html      # Pagina principale
├── style.css       # Stili CSS
├── script.js       # Logica JavaScript e API
└── README.md       # Questa documentazione
```

## Come usare il demo

1. **Cerca Film**: Inserisci il nome di un film e clicca "Cerca"
2. **Carica per ID**: Inserisci l'ID di un film e clicca "Carica Film"
3. **Visualizza Risposte**: Guarda la sezione "Risposta API" per vedere i dati

## Concetti Chiave delle API

### HTTP Methods
- **GET**: Recupera dati (es: informazioni film)
- **POST**: Invia dati (es: login utente)

### Status Codes
- **200**: Successo
- **404**: Non trovato
- **500**: Errore server

### Headers
```javascript
headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer YOUR_TOKEN'
}
```

## Prossimi Passi

1. **Ottieni una API Key**: Registrati su [TMDB](https://www.themoviedb.org/settings/api)
2. **Sostituisci la chiave**: Nel file `script.js`, sostituisci `YOUR_API_KEY`
3. **Sperimenta**: Prova diverse chiamate API e osserva le risposte

## Esempi di API Utili

- **TMDB**: Informazioni sui film
- **OMDb**: Database film alternativo  
- **YouTube**: Video e trailer
- **Spotify**: Colonne sonore

## Sicurezza

⚠️ **Importante**: Non esporre mai le tue API key nel codice frontend in produzione!