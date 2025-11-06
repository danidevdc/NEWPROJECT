# 📄 CV Manager - Sistema de Gestión de Currículums

Una aplicación web moderna y completa para crear, gestionar y descargar currículums vitae profesionales con opciones de exportación a PDF y Word en formato color o blanco y negro.

**🌐 Demo en vivo**: `https://danidevdc.github.io/NEWPROJECT/`

## 🌟 Características

- **Sistema de Autenticación**: Registro e inicio de sesión con almacenamiento local
- **Crear CVs Profesionales**: Formulario completo con todas las secciones necesarias
- **4 Formatos de Descarga**: PDF Color, PDF B/N, Word Color, Word B/N
- **Gestión Completa**: Lista, visualiza y elimina tus currículums guardados
- **Dashboard Intuitivo**: Panel de control con estadísticas y accesos rápidos
- **Diseño Responsive**: Funciona perfectamente en móviles, tablets y escritorio
- **Sin Servidor**: 100% cliente, funciona completamente en tu navegador
- **Sin Base de Datos**: Todo se almacena localmente (localStorage)
- **Despliegue Fácil**: Listo para GitHub Pages sin configuración extra
- **Privacidad Total**: Tus datos nunca salen de tu dispositivo

## 🚀 Instalación y Uso

### ✨ Opción 1: Usar la aplicación desplegada (Recomendado)

Simplemente visita: **`https://danidevdc.github.io/NEWPROJECT/`**

No necesitas instalar nada, funciona directamente en tu navegador.

### 💻 Opción 2: Ejecutar localmente

1. **Clona el repositorio**:
```bash
git clone https://github.com/danidevdc/NEWPROJECT.git
cd NEWPROJECT
```

2. **Instala las dependencias**:
```bash
npm install
```

3. **Ejecuta en modo desarrollo**:
```bash
npm run dev
```
Abre `http://localhost:5173` en tu navegador

4. **Construye para producción**:
```bash
npm run build
```

### 🚀 Desplegar tu propia versión en GitHub Pages

1. **Haz fork del repositorio** (o usa el tuyo)

2. **Actualiza `vite.config.js`** si cambiaste el nombre del repo:
```javascript
base: '/TU-NOMBRE-REPO/',
```

3. **Despliega**:
```bash
npm install
npm run deploy
```

4. **Configura GitHub Pages**:
   - Ve a tu repositorio en GitHub
   - Settings → Pages
   - Source: Selecciona la rama `gh-pages` → Save
   - Espera 1-2 minutos

5. **¡Listo!** Tu app estará en:
`https://TU-USUARIO.github.io/TU-REPO/`

## 📖 Cómo usar la aplicación

### 1. Registro/Login
- Crea una cuenta con tu nombre, email y contraseña
- Inicia sesión con tus credenciales

### 2. Crear un CV
- Ve a "Crear Nuevo CV" desde el dashboard
- Completa el formulario con tu información:
  - Información personal (nombre, email, teléfono, dirección)
  - Resumen profesional
  - Experiencia laboral
  - Educación
  - Habilidades
  - Idiomas
- Guarda tu CV

### 3. Gestionar tus CVs
- Ve a "Ver Mis CVs" para ver todos tus currículums
- Descarga en cualquier formato:
  - **PDF Color**: Diseño profesional con colores
  - **PDF B/N**: Versión en blanco y negro para impresión económica
  - **Word Color**: Documento editable con formato color
  - **Word B/N**: Documento editable en blanco y negro
- Elimina CVs que ya no necesites

### 4. Dashboard
- Visualiza estadísticas de tus CVs
- Acceso rápido a crear o ver currículums

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18**: Librería UI moderna
- **React Router**: Navegación SPA
- **Vite**: Build tool rápido y moderno

### Generación de Documentos
- **jsPDF**: Generación de PDFs
- **docx**: Generación de documentos Word
- **file-saver**: Descarga de archivos

### Estilos
- **CSS3**: Estilos modernos con variables CSS
- **Diseño Responsive**: Mobile-first approach

## 📁 Estructura del Proyecto

```
NEWPROJECT/
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Componente de inicio de sesión
│   │   ├── Register.jsx       # Componente de registro
│   │   ├── Dashboard.jsx      # Panel de control
│   │   ├── CVForm.jsx         # Formulario para crear CVs
│   │   └── CVList.jsx         # Lista de CVs guardados
│   ├── utils/
│   │   └── documentGenerator.js  # Generación de PDFs y Word
│   ├── App.jsx                # Componente principal
│   ├── main.jsx              # Entry point
│   ├── App.css               # Estilos de la app
│   └── index.css             # Estilos globales
├── index.html                # HTML base
├── vite.config.js           # Configuración de Vite
└── package.json             # Dependencias y scripts
```

## 🎨 Características de Diseño

- **Colores Profesionales**: Paleta de colores moderna y profesional
- **Interfaz Intuitiva**: Navegación fácil y clara
- **Feedback Visual**: Alertas y estados de carga
- **Cards Interactivas**: Efectos hover y transiciones suaves
- **Formularios Optimizados**: Validación y UX mejorada

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera
- ✅ Navegadores móviles (Android/iOS)

## 🔒 Privacidad y Seguridad

### ✅ Ventajas de la Privacidad Total

Esta aplicación:
- **NO envía datos a ningún servidor**: Todo permanece en tu navegador
- **NO requiere base de datos**: Almacenamiento 100% local con localStorage
- **NO recopila información personal**: Cero tracking, cero analytics
- **Sin costos de hosting**: Gratis para siempre en GitHub Pages
- **Tus datos son tuyos**: Solo tú tienes acceso a tu información

### ⚠️ Consideraciones Importantes

**Para uso personal/demostración** (como está ahora):
- ✅ Perfecto para crear y descargar tus CVs
- ✅ Sin necesidad de servidor ni costos
- ✅ Funciona completamente offline después de la primera carga

**Limitaciones del localStorage**:
- ⚠️ Los datos se guardan solo en tu navegador actual
- ⚠️ Si borras el caché/datos del navegador, pierdes tu información
- ⚠️ No hay sincronización entre dispositivos
- ⚠️ Cada navegador mantiene datos independientes

**Para uso empresarial/multi-usuario**, necesitarías:
- 🔧 Backend con Node.js/Express o similar
- 🔧 Base de datos (MongoDB, PostgreSQL, etc.)
- 🔧 Autenticación segura (JWT, OAuth2)
- 🔧 Encriptación de contraseñas (bcrypt)
- 🔧 Hosting de servidor (Heroku, Railway, DigitalOcean, etc.)

## 💡 ¿Por qué NO necesita base de datos?

Esta aplicación está diseñada específicamente para funcionar sin servidor:

1. **Almacenamiento Local (localStorage)**:
   - Los navegadores modernos incluyen localStorage
   - Puede guardar hasta 5-10MB de datos
   - Persiste incluso al cerrar el navegador
   - Perfecto para aplicaciones personales

2. **Generación de Documentos en el Cliente**:
   - **jsPDF**: Genera PDFs directamente en el navegador
   - **docx**: Crea documentos Word sin servidor
   - **file-saver**: Descarga archivos localmente
   - Todo el procesamiento ocurre en tu dispositivo

3. **Ventajas**:
   - 🚀 Deploy instantáneo en GitHub Pages (gratis)
   - 💰 Cero costos de servidor o base de datos
   - 🔒 Máxima privacidad (datos nunca salen de tu navegador)
   - ⚡ Funciona completamente offline
   - 🎯 Ideal para uso personal

4. **GitHub Pages es perfecto porque**:
   - Hosting estático gratuito
   - HTTPS automático
   - Deploy automático con GitHub Actions
   - No requiere configuración de servidor
   - Actualizaciones en segundos

## ❓ Preguntas Frecuentes

**¿Necesito instalar algo para usar la aplicación?**
No, solo visita la URL de GitHub Pages y funciona inmediatamente.

**¿Mis datos están seguros?**
Sí, todo se guarda solo en tu navegador. Nadie más tiene acceso.

**¿Funciona offline?**
Sí, después de la primera carga funciona sin internet.

**¿Puedo usarlo en mi celular?**
Sí, es completamente responsive y funciona en móviles.

**¿Se pueden editar los CVs después de crearlos?**
Actualmente no, pero puedes crear uno nuevo o eliminar el existente.

**¿Cuántos CVs puedo crear?**
Depende del espacio de localStorage (generalmente +100 CVs sin problema).

**¿Puedo cambiar los colores del diseño?**
Sí, edita las variables CSS en `src/index.css`.

**¿Funciona en todos los navegadores?**
Sí, en Chrome, Firefox, Safari, Edge y Opera (versiones modernas).

## 🤝 Contribuir

Las contribuciones son bienvenidas:

1. Haz fork del proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Haz commit (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 🎯 Roadmap

### Versión Actual (localStorage - GitHub Pages)
- [x] Sistema de autenticación básico
- [x] CRUD completo de CVs
- [x] Exportación a PDF (color y B/N)
- [x] Exportación a Word (color y B/N)
- [x] Dashboard con estadísticas
- [x] Diseño responsive

### Próximas Mejoras (sin backend)
- [ ] Editar CVs existentes
- [ ] Múltiples plantillas de diseño
- [ ] Vista previa antes de descargar
- [ ] Modo oscuro
- [ ] Exportar/Importar datos (backup)
- [ ] Multi-idioma (ES/EN)
- [ ] Más opciones de personalización de colores

### Versión Avanzada (requeriría backend)
- [ ] Backend con Node.js + Express
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Autenticación segura (JWT/OAuth)
- [ ] Sincronización entre dispositivos
- [ ] Compartir CVs con enlaces
- [ ] Colaboración en tiempo real
- [ ] Análisis de keywords para ATS
- [ ] Importar desde LinkedIn

## 👨‍💻 Autor

Desarrollado con ❤️ para facilitar la creación de currículums profesionales

## 🐛 Reportar Problemas

Si encuentras problemas o tienes sugerencias, abre un issue en GitHub.

---

**¿Te gusta el proyecto? ¡Dale una ⭐ en GitHub!**
