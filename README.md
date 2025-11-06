# 📄 CV Manager - Sistema de Gestión de Currículums

Una aplicación web moderna para crear, gestionar y descargar currículums vitae profesionales con opciones de exportación a PDF y Word en formato color o blanco y negro.

## 🌟 Características

- **Sistema de Autenticación**: Registro e inicio de sesión seguro (almacenamiento local)
- **Crear CVs**: Formulario completo para crear currículums profesionales
- **Múltiples Formatos**: Descarga en PDF o Word
- **Color/Blanco y Negro**: Elige el estilo que prefieras para cada descarga
- **Gestión de CVs**: Lista, visualiza y elimina tus currículums guardados
- **Dashboard**: Panel de control para acceso rápido a todas las funciones
- **Diseño Responsive**: Funciona perfectamente en móviles, tablets y escritorio
- **100% Cliente**: No requiere servidor, funciona completamente en tu navegador
- **Datos Seguros**: Todo se almacena localmente en tu navegador

## 🚀 Instalación y Uso

### Opción 1: Usar la aplicación en GitHub Pages

Visita: `https://[tu-usuario].github.io/NEWPROJECT/`

### Opción 2: Ejecutar localmente

1. **Clona el repositorio**:
```bash
git clone https://github.com/[tu-usuario]/NEWPROJECT.git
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

4. **Construye para producción**:
```bash
npm run build
```

5. **Despliega a GitHub Pages**:
```bash
npm run deploy
```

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

Esta aplicación:
- ✅ NO envía datos a ningún servidor
- ✅ Almacena todo localmente usando localStorage
- ✅ NO recopila información personal
- ✅ Contraseñas almacenadas en tu navegador (solo desarrollo, no usar en producción)
- ✅ Tus datos solo están en tu dispositivo

**Nota de Seguridad**: Esta aplicación usa localStorage para demostración. Para uso en producción, implementa un backend con autenticación segura (JWT, OAuth, etc.).

## 🚀 Despliegue en GitHub Pages

1. Actualiza el campo `base` en `vite.config.js` con el nombre de tu repositorio
2. Ejecuta:
```bash
npm run deploy
```
3. Ve a la configuración de tu repositorio en GitHub
4. En "Pages", selecciona la rama `gh-pages` como fuente
5. Tu aplicación estará disponible en `https://[tu-usuario].github.io/NEWPROJECT/`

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

- [ ] Backend con autenticación segura
- [ ] Base de datos real (MongoDB/PostgreSQL)
- [ ] Plantillas de CV personalizables
- [ ] Editor WYSIWYG
- [ ] Compartir CVs con enlaces
- [ ] Análisis de keywords para ATS
- [ ] Importar desde LinkedIn
- [ ] Modo oscuro
- [ ] Multi-idioma

## 👨‍💻 Autor

Desarrollado con ❤️ para facilitar la creación de currículums profesionales

## 🐛 Reportar Problemas

Si encuentras problemas o tienes sugerencias, abre un issue en GitHub.

---

**¿Te gusta el proyecto? ¡Dale una ⭐ en GitHub!**
