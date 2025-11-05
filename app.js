// Estado de la aplicación
let products = [];
let html5QrcodeScanner = null;
let isScanning = false;

// Elementos del DOM
const startScanBtn = document.getElementById('startScanBtn');
const stopScanBtn = document.getElementById('stopScanBtn');
const scannerContainer = document.getElementById('scanner-container');
const productForm = document.getElementById('productForm');
const productsList = document.getElementById('productsList');
const totalSection = document.getElementById('totalSection');
const totalAmount = document.getElementById('totalAmount');
const clearListBtn = document.getElementById('clearListBtn');
const generatePDFBtn = document.getElementById('generatePDFBtn');
const productCodeInput = document.getElementById('productCode');

// Cargar productos desde localStorage al iniciar
window.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    renderProducts();
});

// Iniciar escáner
startScanBtn.addEventListener('click', startScanner);
stopScanBtn.addEventListener('click', stopScanner);

function startScanner() {
    if (isScanning) return;

    scannerContainer.style.display = 'block';
    startScanBtn.style.display = 'none';
    stopScanBtn.style.display = 'inline-flex';

    html5QrcodeScanner = new Html5Qrcode("reader");

    const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
    };

    html5QrcodeScanner.start(
        { facingMode: "environment" },
        config,
        onScanSuccess,
        onScanError
    ).catch(err => {
        console.error('Error al iniciar el escáner:', err);
        alert('No se pudo acceder a la cámara. Asegúrate de dar permisos de cámara.');
        stopScanner();
    });

    isScanning = true;
}

function stopScanner() {
    if (!isScanning || !html5QrcodeScanner) return;

    html5QrcodeScanner.stop().then(() => {
        scannerContainer.style.display = 'none';
        startScanBtn.style.display = 'inline-flex';
        stopScanBtn.style.display = 'none';
        isScanning = false;
    }).catch(err => {
        console.error('Error al detener el escáner:', err);
    });
}

function onScanSuccess(decodedText, decodedResult) {
    // Rellenar el código en el formulario
    productCodeInput.value = decodedText;

    // Detener el escáner
    stopScanner();

    // Hacer foco en el campo de nombre
    document.getElementById('productName').focus();

    // Mostrar notificación
    showNotification('Código escaneado: ' + decodedText);
}

function onScanError(errorMessage) {
    // Ignorar errores de escaneo continuos
}

// Agregar producto desde el formulario
productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const code = document.getElementById('productCode').value.trim();
    const name = document.getElementById('productName').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const quantity = parseInt(document.getElementById('productQuantity').value);

    if (!code || !name || isNaN(price) || isNaN(quantity)) {
        alert('Por favor, completa todos los campos correctamente.');
        return;
    }

    const product = {
        id: Date.now(),
        code: code,
        name: name,
        price: price,
        quantity: quantity,
        total: price * quantity,
        date: new Date().toISOString()
    };

    products.push(product);
    saveProducts();
    renderProducts();
    productForm.reset();

    showNotification('Producto agregado: ' + name);
});

// Eliminar producto
function deleteProduct(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderProducts();
        showNotification('Producto eliminado');
    }
}

// Limpiar lista
clearListBtn.addEventListener('click', () => {
    if (products.length === 0) {
        alert('No hay productos para eliminar.');
        return;
    }

    if (confirm('¿Estás seguro de eliminar todos los productos?')) {
        products = [];
        saveProducts();
        renderProducts();
        showNotification('Lista limpiada');
    }
});

// Renderizar productos
function renderProducts() {
    if (products.length === 0) {
        productsList.innerHTML = '<p class="empty-state">No hay productos escaneados. ¡Comienza a escanear!</p>';
        totalSection.style.display = 'none';
        return;
    }

    let html = '';
    let total = 0;

    products.forEach(product => {
        total += product.total;
        html += `
            <div class="product-item">
                <div class="product-info">
                    <div class="product-name">${escapeHtml(product.name)}</div>
                    <div class="product-details">
                        <span class="product-code">${escapeHtml(product.code)}</span>
                        <span>Cantidad: ${product.quantity}</span>
                        <span>Precio unitario: $${product.price.toFixed(2)}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <div class="product-price">$${product.total.toFixed(2)}</div>
                    <button class="btn btn-danger" onclick="deleteProduct(${product.id})">
                        <span class="icon">🗑️</span>
                    </button>
                </div>
            </div>
        `;
    });

    productsList.innerHTML = html;
    totalAmount.textContent = total.toFixed(2);
    totalSection.style.display = 'block';
}

// Generar PDF
generatePDFBtn.addEventListener('click', generatePDF);

function generatePDF() {
    if (products.length === 0) {
        alert('No hay productos para generar el PDF.');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Título
    doc.setFontSize(20);
    doc.setTextColor(102, 126, 234);
    doc.text('Registro de Compras', 105, 20, { align: 'center' });

    // Fecha
    doc.setFontSize(10);
    doc.setTextColor(100);
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    doc.text('Fecha: ' + dateStr, 105, 28, { align: 'center' });

    // Tabla de productos
    const tableData = products.map(p => [
        p.code,
        p.name,
        p.quantity.toString(),
        '$' + p.price.toFixed(2),
        '$' + p.total.toFixed(2)
    ]);

    doc.autoTable({
        head: [['Código', 'Producto', 'Cant.', 'Precio Unit.', 'Total']],
        body: tableData,
        startY: 35,
        theme: 'grid',
        styles: {
            fontSize: 9,
            cellPadding: 3
        },
        headStyles: {
            fillColor: [102, 126, 234],
            textColor: 255,
            fontStyle: 'bold'
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245]
        },
        columnStyles: {
            0: { cellWidth: 35 },
            1: { cellWidth: 70 },
            2: { cellWidth: 20, halign: 'center' },
            3: { cellWidth: 30, halign: 'right' },
            4: { cellWidth: 30, halign: 'right' }
        }
    });

    // Total
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.setTextColor(40, 167, 69);
    doc.setFont(undefined, 'bold');
    const total = products.reduce((sum, p) => sum + p.total, 0);
    doc.text('TOTAL: $' + total.toFixed(2), 200, finalY, { align: 'right' });

    // Estadísticas
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.setFont(undefined, 'normal');
    doc.text('Total de productos: ' + products.length, 14, finalY + 10);
    doc.text('Cantidad total de artículos: ' + products.reduce((sum, p) => sum + p.quantity, 0), 14, finalY + 15);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('Generado por Escáner de Compras', 105, 285, { align: 'center' });

    // Guardar PDF
    const filename = 'compras_' + now.toISOString().split('T')[0] + '_' + now.getTime() + '.pdf';
    doc.save(filename);

    showNotification('PDF generado: ' + filename);
}

// Guardar productos en localStorage
function saveProducts() {
    localStorage.setItem('shopping_products', JSON.stringify(products));
}

// Cargar productos desde localStorage
function loadProducts() {
    const saved = localStorage.getItem('shopping_products');
    if (saved) {
        try {
            products = JSON.parse(saved);
        } catch (e) {
            console.error('Error al cargar productos:', e);
            products = [];
        }
    }
}

// Escape HTML para prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
