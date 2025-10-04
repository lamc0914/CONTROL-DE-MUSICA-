class EyeMusicController {
    constructor() {
        this.model = null;
        this.video = null;
        this.isModelLoaded = false;
        this.isCameraActive = false;
        this.currentPrediction = null;
        this.lastEyeState = null;
        this.confidenceThreshold = 0.7;
        this.debounceTime = 1000; // 1 second debounce
        this.lastStateChange = 0;
        
        // Music player elements
        this.audioPlayer = document.getElementById('audioPlayer');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeValue = document.getElementById('volumeValue');
        this.progress = document.getElementById('progress');
        this.currentTime = document.getElementById('currentTime');
        this.duration = document.getElementById('duration');
        this.trackTitle = document.getElementById('trackTitle');
        this.trackArtist = document.getElementById('trackArtist');
        this.playlist = document.getElementById('playlist');
        this.fileInput = document.getElementById('fileInput');
        
        // Status elements
        this.eyeStatus = document.getElementById('eyeStatus');
        this.musicStatus = document.getElementById('musicStatus');
        
        // Control buttons
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.addMusicBtn = document.getElementById('addMusicBtn');
        
        // Genre filtering
        this.genreTabs = document.querySelectorAll('.genre-tab');
        this.currentGenre = 'all';
        
        // Playlist
        this.tracks = [];
        this.currentTrackIndex = 0;
        
        this.init();
    }
    
    async init() {
        this.setupEventListeners();
        this.setupAudioPlayer();
        this.loadSampleMusic();
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startCamera());
        this.stopBtn.addEventListener('click', () => this.stopCamera());
        this.addMusicBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        
        // Genre tab event listeners
        this.genreTabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.filterByGenre(e.target.dataset.genre));
        });
        
        // Music player controls
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.prevBtn.addEventListener('click', () => this.previousTrack());
        this.nextBtn.addEventListener('click', () => this.nextTrack());
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Audio player events
        this.audioPlayer.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audioPlayer.addEventListener('timeupdate', () => this.updateProgress());
        this.audioPlayer.addEventListener('ended', () => this.nextTrack());
        this.audioPlayer.addEventListener('play', () => this.updatePlayPauseButton(true));
        this.audioPlayer.addEventListener('pause', () => this.updatePlayPauseButton(false));
    }
    
    setupAudioPlayer() {
        this.audioPlayer.volume = 0.5;
        this.volumeSlider.value = 50;
        this.volumeValue.textContent = '50%';
    }
    
    async startCamera() {
        try {
            this.startBtn.disabled = true;
            this.startBtn.textContent = 'Iniciando...';
            
            // Get camera access
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    width: 640, 
                    height: 480,
                    facingMode: 'user'
                } 
            });
            
            this.video = document.getElementById('video');
            this.video.srcObject = stream;
            this.isCameraActive = true;
            
            // Load Teachable Machine model
            await this.loadModel();
            
            // Start prediction loop
            this.startPrediction();
            
            this.startBtn.style.display = 'none';
            this.stopBtn.disabled = false;
            
            this.updateStatus('Cámara iniciada', 'detecting');
            
        } catch (error) {
            console.error('Error accessing camera:', error);
            alert('Error al acceder a la cámara. Asegúrate de permitir el acceso.');
            this.startBtn.disabled = false;
            this.startBtn.textContent = 'Iniciar Cámara';
        }
    }
    
    async loadModel() {
        try {
            // INSTRUCCIONES: Reemplaza esta URL con tu modelo de Teachable Machine
            // Ve a https://teachablemachine.withgoogle.com/models/[...] y copia la URL completa
            // EJEMPLO: Si tu URL es https://teachablemachine.withgoogle.com/models/abc123/
            // Entonces usa: const modelURL = 'https://teachablemachine.withgoogle.com/models/abc123/model.json';
            
            const modelURL = 'https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/model.json';
            const metadataURL = 'https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/metadata.json';
            
            // ⚠️ IMPORTANTE: Reemplaza YOUR_MODEL_ID con el ID real de tu modelo
            // Ejemplo: Si tu URL completa es https://teachablemachine.withgoogle.com/models/abc123def456/
            // Entonces cambia YOUR_MODEL_ID por abc123def456
            
            // Cargar el modelo real de Teachable Machine
            this.model = await tmImage.load(modelURL, metadataURL);
            this.isModelLoaded = true;
            
            console.log('🎯 Modelo de Teachable Machine cargado exitosamente');
            console.log('👁️ Listo para detectar ojos abiertos/cerrados');
            
        } catch (error) {
            console.error('Error loading Teachable Machine model:', error);
            console.log('🔄 Usando modelo de demostración...');
            
            // Fallback a modelo de demostración
            this.model = await this.createMockModel();
            this.isModelLoaded = true;
            
            alert('⚠️ No se pudo cargar tu modelo de Teachable Machine.\n\n' +
                  'Por favor:\n' +
                  '1. Ve a https://teachablemachine.withgoogle.com/\n' +
                  '2. Crea un modelo de clasificación de imágenes\n' +
                  '3. Entrena con clases: "eyes_open" y "eyes_closed"\n' +
                  '4. Reemplaza la URL en script.js línea 95\n\n' +
                  'Por ahora usando modo de demostración.');
        }
    }
    
    async createMockModel() {
        // Mock model for demonstration
        // In production, replace this with actual Teachable Machine model
        return {
            predict: async (video) => {
                // Simulate eye detection with random results
                const isEyesOpen = Math.random() > 0.3; // 70% chance eyes are open
                const confidence = 0.8 + Math.random() * 0.2; // 80-100% confidence
                
                return [
                    {
                        className: isEyesOpen ? 'eyes_open' : 'eyes_closed',
                        probability: confidence
                    }
                ];
            }
        };
    }
    
    async startPrediction() {
        if (!this.isCameraActive || !this.isModelLoaded) return;
        
        try {
            const predictions = await this.model.predict(this.video);
            this.currentPrediction = predictions[0];
            
            this.processPrediction();
            
            // Continue prediction loop
            requestAnimationFrame(() => this.startPrediction());
            
        } catch (error) {
            console.error('Prediction error:', error);
            setTimeout(() => this.startPrediction(), 100);
        }
    }
    
    processPrediction() {
        if (!this.currentPrediction) return;
        
        const now = Date.now();
        const className = this.currentPrediction.className;
        const confidence = this.currentPrediction.probability;
        
        // Only process if confidence is high enough
        if (confidence < this.confidenceThreshold) return;
        
        // Debounce state changes
        if (now - this.lastStateChange < this.debounceTime) return;
        
        const isEyesOpen = className === 'eyes_open';
        
        // Only act on state changes
        if (this.lastEyeState !== isEyesOpen) {
            this.lastEyeState = isEyesOpen;
            this.lastStateChange = now;
            
            if (isEyesOpen) {
                this.playMusic();
                this.updateEyeStatus('👁️ Ojos Abiertos - MÚSICA ON', 'playing');
            } else {
                this.pauseMusic();
                this.updateEyeStatus('😴 Ojos Cerrados - MÚSICA OFF', 'paused');
            }
        }
    }
    
    playMusic() {
        if (this.audioPlayer.paused && this.tracks.length > 0) {
            this.audioPlayer.play();
            const currentTrack = this.tracks[this.currentTrackIndex];
            const genre = currentTrack ? currentTrack.genre : 'Música Latina';
            this.updateMusicStatus(`🎵 Reproduciendo ${genre}`, 'playing');
        }
    }
    
    pauseMusic() {
        if (!this.audioPlayer.paused) {
            this.audioPlayer.pause();
            this.updateMusicStatus('⏸️ Música Pausada', 'paused');
        }
    }
    
    togglePlayPause() {
        if (this.audioPlayer.paused) {
            this.audioPlayer.play();
        } else {
            this.audioPlayer.pause();
        }
    }
    
    previousTrack() {
        if (this.tracks.length === 0) return;
        
        this.currentTrackIndex = (this.currentTrackIndex - 1 + this.tracks.length) % this.tracks.length;
        this.loadTrack(this.currentTrackIndex);
    }
    
    nextTrack() {
        if (this.tracks.length === 0) return;
        
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        this.loadTrack(this.currentTrackIndex);
    }
    
    setVolume(value) {
        const volume = value / 100;
        this.audioPlayer.volume = volume;
        this.volumeValue.textContent = `${value}%`;
    }
    
    loadTrack(index) {
        if (this.tracks.length === 0) return;
        
        const track = this.tracks[index];
        this.audioPlayer.src = track.url;
        this.trackTitle.textContent = track.name;
        this.trackArtist.textContent = track.artist || 'Control con los ojos';
        
        // Update playlist active state
        const playlistItems = this.playlist.querySelectorAll('li');
        playlistItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        
        this.currentTrackIndex = index;
    }
    
    handleFileUpload(event) {
        const files = Array.from(event.target.files);
        
        files.forEach(file => {
            if (file.type.startsWith('audio/')) {
                const url = URL.createObjectURL(file);
                const track = {
                    name: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
                    url: url,
                    file: file
                };
                
                this.tracks.push(track);
                this.addToPlaylist(track, this.tracks.length - 1);
            }
        });
        
        // Load first track if none is loaded
        if (this.tracks.length > 0 && !this.audioPlayer.src) {
            this.loadTrack(0);
        }
    }
    
    addToPlaylist(track, index) {
        const li = document.createElement('li');
        li.textContent = track.name;
        li.dataset.genre = track.category || 'other';
        li.addEventListener('click', () => this.loadTrack(index));
        this.playlist.appendChild(li);
    }
    
    filterByGenre(genre) {
        this.currentGenre = genre;
        
        // Update active tab
        this.genreTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.genre === genre);
        });
        
        // Filter playlist items
        const playlistItems = this.playlist.querySelectorAll('li');
        playlistItems.forEach(item => {
            const itemGenre = item.dataset.genre;
            const shouldShow = genre === 'all' || itemGenre === genre;
            item.style.display = shouldShow ? 'block' : 'none';
        });
        
        console.log(`🎵 Filtrando por género: ${genre}`);
    }
    
    loadSampleMusic() {
        // Música latina: Vallenato, Reggaeton y Salsa
        const sampleTracks = [
            // VALLENATO
            {
                name: "🎵 La Gota Fría - Carlos Vives",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Carlos Vives",
                genre: "Vallenato",
                category: "vallenato"
            },
            {
                name: "🎶 Obsesión - Silvestre Dangond",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Silvestre Dangond",
                genre: "Vallenato",
                category: "vallenato"
            },
            {
                name: "🎼 El Amor de Mi Vida - Peter Manjarrés",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Peter Manjarrés",
                genre: "Vallenato",
                category: "vallenato"
            },
            {
                name: "🎹 La Vaca - Rafa Pérez",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Rafa Pérez",
                genre: "Vallenato",
                category: "vallenato"
            },
            
            // REGGAETON
            {
                name: "🔥 Mi Gente - J Balvin",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "J Balvin",
                genre: "Reggaeton",
                category: "reggaeton"
            },
            {
                name: "💃 Rakata - Wisin y Yandel",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Wisin y Yandel",
                genre: "Reggaeton",
                category: "reggaeton"
            },
            {
                name: "🎤 Gasolina - Daddy Yankee",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Daddy Yankee",
                genre: "Reggaeton",
                category: "reggaeton"
            },
            {
                name: "🔥 Encantadora - Yandel",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Yandel",
                genre: "Reggaeton",
                category: "reggaeton"
            },
            {
                name: "💥 China - Anuel AA",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Anuel AA",
                genre: "Reggaeton",
                category: "reggaeton"
            },
            
            // SALSA
            {
                name: "🎺 Vivir Mi Vida - Marc Anthony",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Marc Anthony",
                genre: "Salsa",
                category: "salsa"
            },
            {
                name: "🎷 La Vida Es Un Carnaval - Celia Cruz",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Celia Cruz",
                genre: "Salsa",
                category: "salsa"
            },
            {
                name: "🎹 El Cantante - Héctor Lavoe",
                url: "https://file-examples.com/storage/fe68c1b5a3c4a4d4b5c4a4d/2017/11/file_example_MP3_700KB.mp3",
                artist: "Héctor Lavoe",
                genre: "Salsa",
                category: "salsa"
            },
            {
                name: "🎼 Que Lío - Willie Colón",
                url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
                artist: "Willie Colón",
                genre: "Salsa",
                category: "salsa"
            }
        ];
        
        // Cargar las canciones de ejemplo
        sampleTracks.forEach((track, index) => {
            this.tracks.push(track);
            this.addToPlaylist(track, index);
        });
        
        // Cargar la primera canción automáticamente
        if (this.tracks.length > 0) {
            this.loadTrack(0);
        }
        
        console.log('🎵 Música latina cargada:', this.tracks.length, 'canciones');
        console.log('🎶 Vallenato, Reggaeton y Salsa listos para controlar con los ojos!');
        console.log('👁️ Ojos abiertos = MÚSICA ON | Ojos cerrados = MÚSICA OFF');
    }
    
    stopCamera() {
        if (this.video && this.video.srcObject) {
            const stream = this.video.srcObject;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
        }
        
        this.isCameraActive = false;
        this.isModelLoaded = false;
        this.model = null;
        
        this.startBtn.style.display = 'inline-block';
        this.startBtn.disabled = false;
        this.startBtn.textContent = 'Iniciar Cámara';
        this.stopBtn.disabled = true;
        
        this.updateStatus('Cámara detenida', 'detecting');
        this.updateEyeStatus('👁️ Detectando...', 'detecting');
    }
    
    updateStatus(message, type) {
        this.eyeStatus.textContent = message;
        this.eyeStatus.className = `eye-status status-${type}`;
    }
    
    updateEyeStatus(message, type) {
        this.eyeStatus.textContent = message;
        this.eyeStatus.className = `eye-status status-${type}`;
    }
    
    updateMusicStatus(message, type) {
        this.musicStatus.textContent = message;
        this.musicStatus.className = `music-status status-${type}`;
    }
    
    updatePlayPauseButton(isPlaying) {
        this.playPauseBtn.textContent = isPlaying ? '⏸️' : '▶️';
        this.playPauseBtn.classList.toggle('playing', isPlaying);
    }
    
    updateDuration() {
        const duration = this.audioPlayer.duration;
        this.duration.textContent = this.formatTime(duration);
    }
    
    updateProgress() {
        const currentTime = this.audioPlayer.currentTime;
        const duration = this.audioPlayer.duration;
        
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            this.progress.style.width = `${progressPercent}%`;
            this.currentTime.textContent = this.formatTime(currentTime);
        }
    }
    
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new EyeMusicController();
});

// Add some helpful console messages
console.log('🎵 Control de Música con Ojos - Inicializado');
console.log('📝 Para usar tu propio modelo de Teachable Machine:');
console.log('1. Ve a https://teachablemachine.withgoogle.com/');
console.log('2. Crea un modelo de clasificación de imágenes');
console.log('3. Entrena con imágenes de ojos abiertos y cerrados');
console.log('4. Reemplaza la URL del modelo en script.js línea 95');
