// API Demo per VixSrc
class APIDemo {
  constructor() {
    this.apiBaseUrl = 'https://api.themoviedb.org/3';
    this.apiKey = 'YOUR_API_KEY'; // Sostituisci con la tua chiave API
    this.init();
  }

  init() {
    this.createAPIInterface();
    this.setupEventListeners();
  }

  createAPIInterface() {
    const container = document.querySelector('.player-container');
    
    // Aggiungi controlli API sopra il player
    const apiControls = document.createElement('div');
    apiControls.className = 'api-controls';
    apiControls.innerHTML = `
      <div class="api-section">
        <h3>Test API</h3>
        <div class="input-group">
          <input type="text" id="movie-search" placeholder="Cerca film..." />
          <button id="search-btn">Cerca</button>
        </div>
        <div class="input-group">
          <input type="number" id="movie-id" placeholder="ID Film (es: 786892)" value="786892" />
          <button id="load-movie">Carica Film</button>
        </div>
      </div>
      
      <div class="api-response">
        <h4>Risposta API:</h4>
        <pre id="api-output">Nessuna chiamata API ancora effettuata</pre>
      </div>
    `;
    
    container.parentNode.insertBefore(apiControls, container);
  }

  setupEventListeners() {
    document.getElementById('search-btn').addEventListener('click', () => {
      const query = document.getElementById('movie-search').value;
      if (query) this.searchMovies(query);
    });

    document.getElementById('load-movie').addEventListener('click', () => {
      const movieId = document.getElementById('movie-id').value;
      if (movieId) this.loadMovie(movieId);
    });
  }

  async searchMovies(query) {
    try {
      this.showLoading();
      
      // Controlla se abbiamo una API key valida
      if (this.apiKey === 'YOUR_API_KEY') {
        this.useDemoData(query);
        return;
      }
      
      // Esempio di chiamata API (usando TMDB come esempio)
      const response = await fetch(`${this.apiBaseUrl}/search/movie?api_key=${this.apiKey}&query=${encodeURIComponent(query)}&language=it`);
      const data = await response.json();
      
      this.displayAPIResponse('Search Movies', data);
      
      if (data.success === false) {
        this.showAPIKeyHelp();
        return;
      }
      
      if (data.results && data.results.length > 0) {
        this.displayMovieResults(data.results.slice(0, 5));
      }
    } catch (error) {
      this.displayError('Errore nella ricerca', error);
    }
  }

  async loadMovie(movieId) {
    try {
      this.showLoading();
      
      // Simula caricamento del film nel player VixSrc
      const vixUrl = `https://vixsrc.to/movie/${movieId}?lang=it&autoplay=false`;
      const iframe = document.getElementById('vix-player');
      iframe.src = vixUrl;
      
      // Mostra info sulla chiamata
      this.displayAPIResponse('Load Movie', {
        action: 'Caricamento film nel player',
        movieId: movieId,
        vixUrl: vixUrl,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      this.displayError('Errore nel caricamento', error);
    }
  }

  displayMovieResults(movies) {
    const resultsDiv = document.createElement('div');
    resultsDiv.className = 'movie-results';
    resultsDiv.innerHTML = `
      <h4>Risultati trovati:</h4>
      ${movies.map(movie => `
        <div class="movie-item" data-id="${movie.id}">
          <strong>${movie.title}</strong> (${movie.release_date?.split('-')[0] || 'N/A'})
          <button onclick="apiDemo.loadMovie(${movie.id})">Carica</button>
        </div>
      `).join('')}
    `;
    
    // Rimuovi risultati precedenti
    const existing = document.querySelector('.movie-results');
    if (existing) existing.remove();
    
    document.querySelector('.api-controls').appendChild(resultsDiv);
  }

  displayAPIResponse(action, data) {
    const output = document.getElementById('api-output');
    const response = {
      action: action,
      timestamp: new Date().toISOString(),
      data: data
    };
    
    output.textContent = JSON.stringify(response, null, 2);
    output.className = 'success';
  }

  displayError(action, error) {
    const output = document.getElementById('api-output');
    const errorResponse = {
      action: action,
      timestamp: new Date().toISOString(),
      error: error.message || error
    };
    
    output.textContent = JSON.stringify(errorResponse, null, 2);
    output.className = 'error';
  }

  showLoading() {
    const output = document.getElementById('api-output');
    output.textContent = 'Caricamento...';
    output.className = 'loading';
  }

  useDemoData(query) {
    // Dati demo per mostrare come funzionano le API
    const demoMovies = {
      'avengers': [{ id: 299536, title: 'Avengers: Infinity War', release_date: '2018-04-25' }],
      'spider': [{ id: 634649, title: 'Spider-Man: No Way Home', release_date: '2021-12-15' }],
      'batman': [{ id: 414906, title: 'The Batman', release_date: '2022-03-01' }]
    };
    
    const searchKey = Object.keys(demoMovies).find(key => 
      query.toLowerCase().includes(key)
    );
    
    const results = searchKey ? demoMovies[searchKey] : [];
    
    const demoResponse = {
      page: 1,
      results: results,
      total_pages: 1,
      total_results: results.length,
      demo_mode: true,
      message: 'Modalità demo attiva - Ottieni una API key per dati reali'
    };
    
    this.displayAPIResponse('Search Movies (Demo)', demoResponse);
    
    if (results.length > 0) {
      this.displayMovieResults(results);
    } else {
      this.showDemoHelp();
    }
  }

  showAPIKeyHelp() {
    const output = document.getElementById('api-output');
    output.innerHTML = `
<strong>❌ API Key non valida</strong>

Per usare l'API TMDB:
1. Vai su https://www.themoviedb.org/settings/api
2. Registrati e ottieni la tua API key
3. Sostituisci 'YOUR_API_KEY' nel file script.js

<strong>💡 Nel frattempo, prova:</strong>
- "avengers", "spider", "batman" per i dati demo
    `;
    output.className = 'error';
  }

  showDemoHelp() {
    const output = document.getElementById('api-output');
    output.innerHTML = `
<strong>🎭 Modalità Demo</strong>

Film disponibili per il test:
- "avengers" → Avengers: Infinity War
- "spider" → Spider-Man: No Way Home  
- "batman" → The Batman

Ottieni una API key TMDB per cercare qualsiasi film!
    `;
    output.className = 'demo';
  }
}

// Inizializza quando la pagina è caricata
document.addEventListener('DOMContentLoaded', () => {
  window.apiDemo = new APIDemo();
});