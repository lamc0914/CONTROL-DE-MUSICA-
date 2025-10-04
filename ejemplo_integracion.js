// 🎯 EJEMPLO DE CÓMO INTEGRAR TU MODELO DE TEACHABLE MACHINE
// 
// PASO 1: Copia la URL completa de tu modelo
// Ejemplo: https://teachablemachine.withgoogle.com/models/abc123def456/
//
// PASO 2: Reemplaza las URLs en script.js (líneas 129-130)

// EJEMPLO 1: Si tu URL es https://teachablemachine.withgoogle.com/models/abc123def456/
const modelURL_ejemplo1 = 'https://teachablemachine.withgoogle.com/models/abc123def456/model.json';
const metadataURL_ejemplo1 = 'https://teachablemachine.withgoogle.com/models/abc123def456/metadata.json';

// EJEMPLO 2: Si tu URL es https://teachablemachine.withgoogle.com/models/xyz789uvw012/
const modelURL_ejemplo2 = 'https://teachablemachine.withgoogle.com/models/xyz789uvw012/model.json';
const metadataURL_ejemplo2 = 'https://teachablemachine.withgoogle.com/models/xyz789uvw012/metadata.json';

// 🎵 TU SISTEMA YA INCLUYE MÚSICA LATINA:
// - Vallenato: Carlos Vives, Silvestre, Peter Manjarrés, Rafa Pérez
// - Reggaeton: J Balvin, Wisin y Yandel, Daddy Yankee, Yandel, Anuel AA
// - Salsa: Marc Anthony, Celia Cruz, Héctor Lavoe, Willie Colón

// 👁️ CONTROL CON LOS OJOS:
// - Ojos abiertos = MÚSICA ON (reproduce música latina)
// - Ojos cerrados = MÚSICA OFF (suspende la música)

// ⚠️ IMPORTANTE: Tu modelo debe tener estas clases exactas:
// - "eyes_open" (ojos abiertos)
// - "eyes_closed" (ojos cerrados)

console.log('🎵 Sistema de Control de Música Latina con Ojos');
console.log('👁️ Ojos abiertos = MÚSICA ON | Ojos cerrados = MÚSICA OFF');
console.log('🎶 Géneros: Vallenato, Reggaeton, Salsa');
