# 🎯 Instrucciones para Integrar tu Modelo de Teachable Machine

## 📋 Pasos para configurar tu control de música latina con los ojos:

### 1. 🔗 Obtener la URL de tu modelo

1. Ve a tu modelo en Teachable Machine: https://teachablemachine.withgoogle.com/models/[...]
2. Copia la URL completa de tu modelo
3. Debe verse así: `https://teachablemachine.withgoogle.com/models/abc123def456/`

### 2. ✏️ Editar el archivo script.js

1. Abre el archivo `script.js`
2. Busca las líneas 129-130:
   ```javascript
   const modelURL = 'https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/model.json';
   const metadataURL = 'https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/metadata.json';
   ```

3. Reemplaza `YOUR_MODEL_ID` con el ID real de tu modelo

### 3. 🎯 Ejemplo de configuración

Si tu URL es: `https://teachablemachine.withgoogle.com/models/abc123def456/`

Entonces cambia el código a:
```javascript
const modelURL = 'https://teachablemachine.withgoogle.com/models/abc123def456/model.json';
const metadataURL = 'https://teachablemachine.withgoogle.com/models/abc123def456/metadata.json';
```

### 4. 👁️ Clases requeridas en tu modelo

Tu modelo de Teachable Machine DEBE tener exactamente estas dos clases:

- **`eyes_open`** - Para MÚSICA ON (ojos abiertos)
- **`eyes_closed`** - Para MÚSICA OFF (ojos cerrados)

### 5. 🎵 Música incluida

Tu sistema ya tiene música latina lista:
- **🎵 Vallenato**: Carlos Vives, Silvestre, Peter Manjarrés, Rafa Pérez
- **🔥 Reggaeton**: J Balvin, Wisin y Yandel, Daddy Yankee, Yandel, Anuel AA
- **🎺 Salsa**: Marc Anthony, Celia Cruz, Héctor Lavoe, Willie Colón

### 6. 🚀 Probar el sistema

1. Abre `index.html` en tu navegador
2. Haz clic en "Iniciar Cámara"
3. **👁️ Ojos abiertos** = **MÚSICA ON** (reproduce música latina)
4. **😴 Ojos cerrados** = **MÚSICA OFF** (suspende la música)

## ⚠️ Notas importantes:

- Usa exactamente los nombres de clases: `eyes_open` y `eyes_closed`
- Entrena tu modelo con al menos 50-100 imágenes por clase
- Asegúrate de que tu modelo esté publicado en Teachable Machine
- La detección funciona mejor con buena iluminación

## 🆘 Si necesitas ayuda:

1. Verifica que la URL de tu modelo sea correcta
2. Asegúrate de que las clases se llamen exactamente `eyes_open` y `eyes_closed`
3. Revisa la consola del navegador para ver errores
4. Prueba con diferentes condiciones de iluminación

¡Disfruta controlando tu música latina con los ojos! 🎵👁️
