# 📱 Escáner de Códigos QR y Barras - Registro de Compras

Una aplicación web moderna y fácil de usar para escanear códigos QR y códigos de barras de productos de supermercados, registrar tus compras y generar reportes en PDF.

## 🌟 Características

- **Escaneo de Códigos**: Escanea códigos QR y códigos de barras usando la cámara de tu dispositivo
- **Entrada Manual**: Agrega productos manualmente si lo prefieres
- **Lista de Compras**: Visualiza todos tus productos escaneados en una lista organizada
- **Cálculo Automático**: Calcula automáticamente el total de tu compra
- **Generación de PDF**: Crea reportes en PDF de tus compras con un solo clic
- **Almacenamiento Local**: Tus datos se guardan automáticamente en tu navegador
- **Diseño Responsive**: Funciona perfectamente en móviles, tablets y escritorio
- **100% Cliente**: No requiere servidor, funciona completamente en tu navegador

## 🚀 Uso

### Opción 1: Usar la aplicación en línea

Visita la aplicación desplegada en GitHub Pages:
`https://[tu-usuario].github.io/[nombre-repositorio]/`

### Opción 2: Ejecutar localmente

1. Clona este repositorio:
```bash
git clone https://github.com/[tu-usuario]/[nombre-repositorio].git
cd [nombre-repositorio]
```

2. Abre `index.html` en tu navegador web
   - Puedes hacer doble clic en el archivo
   - O usar un servidor local como:
   ```bash
   python -m http.server 8000
   # Luego abre http://localhost:8000
   ```

## 📖 Cómo usar la aplicación

1. **Escanear un producto**:
   - Haz clic en "Iniciar Escáner"
   - Permite el acceso a tu cámara
   - Enfoca el código QR o código de barras del producto
   - El código se escaneará automáticamente

2. **Agregar información del producto**:
   - El código escaneado se agregará automáticamente al campo "Código"
   - Completa el nombre, precio y cantidad del producto
   - Haz clic en "Agregar Producto"

3. **Ver tus compras**:
   - Todos los productos aparecerán en la lista
   - Podrás ver el total calculado automáticamente

4. **Generar PDF**:
   - Haz clic en "Generar PDF"
   - Se descargará un archivo PDF con todos tus productos y el total

5. **Eliminar productos**:
   - Usa el botón 🗑️ en cada producto para eliminarlo
   - O usa "Limpiar Lista" para eliminar todos los productos

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos modernos y responsivos
- **JavaScript**: Lógica de la aplicación
- **html5-qrcode**: Librería para escaneo de códigos QR y barras
- **jsPDF**: Generación de documentos PDF
- **jsPDF-AutoTable**: Creación de tablas en PDF
- **LocalStorage API**: Almacenamiento de datos en el navegador

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera
- ✅ Navegadores móviles (Android/iOS)

**Nota**: Para usar el escáner de cámara, necesitarás dar permisos de cámara a la aplicación.

## 🔒 Privacidad

Esta aplicación:
- NO envía datos a ningún servidor
- Almacena todo localmente en tu navegador
- NO recopila información personal
- NO requiere registro o inicio de sesión

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu característica (`git checkout -b feature/AmazingFeature`)
3. Haz commit de tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Haz push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ para facilitar el registro de compras

## 🐛 Reportar Problemas

Si encuentras algún problema o tienes sugerencias, por favor abre un issue en GitHub.

## 🎯 Roadmap

- [ ] Soporte para múltiples listas de compras
- [ ] Exportación a Excel
- [ ] Gráficos de gastos
- [ ] Categorías de productos
- [ ] Historial de compras
- [ ] Comparación de precios
- [ ] Modo oscuro

---

**¿Te gusta el proyecto? ¡Dale una ⭐ en GitHub!**
