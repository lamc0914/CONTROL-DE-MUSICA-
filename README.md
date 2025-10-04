# 🎵 Control de Música Latina con Ojos

Una aplicación web que permite controlar música latina (Vallenato, Reggaeton, Salsa) usando la detección de ojos a través de Teachable Machine de Google.

**👁️ Ojos abiertos = MÚSICA ON | 😴 Ojos cerrados = MÚSICA OFF**

## ✨ Características

- **🎵 Música Latina**: Vallenato, Reggaeton y Salsa con artistas populares
- **👁️ Control con los ojos**: Ojos abiertos = MÚSICA ON, ojos cerrados = MÚSICA OFF
- **🎶 Artistas incluidos**: Carlos Vives, Silvestre, Peter Manjarrés, Rafa Pérez, J Balvin, Wisin y Yandel, Daddy Yankee, Yandel, Anuel AA, Marc Anthony, Celia Cruz, Héctor Lavoe, Willie Colón
- **🎯 Filtros por género**: Pestañas para filtrar Vallenato, Reggaeton o Salsa
- **🎮 Reproductor completo**: Controles de volumen, progreso, siguiente/anterior
- **📱 Interfaz moderna**: Diseño responsive y atractivo
- **🔍 Detección en tiempo real**: Análisis continuo del estado de los ojos

## 🚀 Cómo usar

### 1. Configurar tu modelo de Teachable Machine

1. Ve a [Teachable Machine](https://teachablemachine.withgoogle.com/)
2. Crea un nuevo proyecto de **Clasificación de Imágenes**
3. Crea dos clases:
   - `eyes_open` (ojos abiertos) - para MÚSICA ON
   - `eyes_closed` (ojos cerrados) - para MÚSICA OFF
4. Sube imágenes de ejemplo para cada clase (mínimo 50-100 por clase)
5. Entrena el modelo
6. Exporta el modelo y copia las URLs
7. **IMPORTANTE**: Usa exactamente estos nombres de clases para que funcione correctamente

### 2. Integrar tu modelo

1. Abre `script.js`
2. En las líneas 126-127, reemplaza las URLs del modelo:

```javascript
const modelURL = 'https://teachablemachine.withgoogle.com/models/TU_MODELO_ID/model.json';
const metadataURL = 'https://teachablemachine.withgoogle.com/models/TU_MODELO_ID/metadata.json';
```

3. Reemplaza `TU_MODELO_ID` con el ID real de tu modelo de Teachable Machine
4. **Ejemplo**: Si tu URL es `https://teachablemachine.withgoogle.com/models/abc123/`, entonces usa `abc123` como TU_MODELO_ID

### 3. Ejecutar la aplicación

1. Abre `index.html` en tu navegador
2. Haz clic en "Iniciar Cámara"
3. Permite el acceso a la cámara
4. **¡La música latina ya está cargada!** (Vallenato, Reggaeton, Salsa)
5. Usa las pestañas para filtrar por género musical
6. **👁️ Ojos abiertos = MÚSICA ON** | **😴 Ojos cerrados = MÚSICA OFF**
7. ¡Disfruta controlando tu música latina con los ojos!

## 🎯 Funcionamiento

### Detección de Ojos
- La aplicación analiza continuamente el video de la cámara
- Usa un modelo de machine learning para detectar si los ojos están abiertos o cerrados
- Solo actúa cuando la confianza de la predicción es alta (>70%)
- Incluye un sistema de debounce para evitar cambios rápidos

### Control de Música
- **Ojos abiertos**: La música se reproduce automáticamente
- **Ojos cerrados**: La música se pausa automáticamente
- Controles manuales también disponibles

## 🛠️ Tecnologías utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos modernos y responsive
- **JavaScript**: Lógica de la aplicación
- **TensorFlow.js**: Framework de machine learning
- **Teachable Machine**: Modelo de detección de ojos
- **Web APIs**: Cámara, audio, archivos

## 📱 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones recientes)
- **Dispositivos**: Desktop, tablet, móvil
- **Cámara**: Requiere acceso a la cámara del dispositivo
- **HTTPS**: Recomendado para mejor rendimiento

## 🎵 Formatos de audio soportados

- MP3
- WAV
- OGG
- AAC
- FLAC

## ⚙️ Configuración avanzada

### Ajustar sensibilidad
En `script.js`, puedes modificar:

```javascript
this.confidenceThreshold = 0.7; // Umbral de confianza (0-1)
this.debounceTime = 1000; // Tiempo de debounce en ms
```

### Personalizar clases
Si usas diferentes nombres de clases en tu modelo:

```javascript
const isEyesOpen = className === 'tu_clase_ojos_abiertos';
```

## 🐛 Solución de problemas

### La cámara no funciona
- Asegúrate de permitir el acceso a la cámara
- Verifica que no haya otras aplicaciones usando la cámara
- Prueba en un navegador diferente

### El modelo no carga
- Verifica que las URLs del modelo sean correctas
- Asegúrate de que el modelo esté publicado en Teachable Machine
- Revisa la consola del navegador para errores

### La detección no es precisa
- Entrena tu modelo con más imágenes
- Usa imágenes variadas (diferentes ángulos, iluminación, personas)
- Ajusta el `confidenceThreshold` si es necesario

## 📝 Notas importantes

- **Privacidad**: Todo el procesamiento se hace localmente en tu navegador
- **Rendimiento**: Funciona mejor con buena iluminación y cámara estable
- **Modelo**: El modelo incluido es de demostración, reemplázalo con tu propio modelo entrenado

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si encuentras bugs o tienes ideas para mejorar la aplicación, no dudes en crear un issue o pull request.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para proyectos personales y comerciales.

---

**¡Disfruta controlando tu música con los ojos! 🎵👁️**
