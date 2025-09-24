// Variables globales para pasar datos
var datosEmpleado = {};

function irAResultados() {
    // Obtener valores
    var nombre = document.getElementById('nombre').value;
    var sueldo = parseFloat(document.getElementById('sueldo').value);
    var meses = parseInt(document.getElementById('meses').value);

    // Validar
    if (!nombre) {
        alert('Ingresa el nombre del empleado');
        return;
    }
    if (!sueldo || sueldo <= 0) {
        alert('Ingresa un sueldo válido');
        return;
    }
    if (!meses || meses < 0) {
        alert('Ingresa los meses trabajados');
        return;
    }

    // Calcular
    var añosCompletos = Math.floor(meses / 12);
    var mesesSobrantes = meses % 12;
    
    var extrasPorAños = añosCompletos * 2000;
    if (extrasPorAños > 10000) {
        extrasPorAños = 10000;
    }
    
    var extrasPorMeses = mesesSobrantes * 100;
    var totalAguinaldo = extrasPorAños + extrasPorMeses;
    var totalAPagar = sueldo + totalAguinaldo;

    // Guardar datos
    datosEmpleado = {
        nombre: nombre,
        sueldo: sueldo,
        meses: meses,
        añosCompletos: añosCompletos,
        mesesSobrantes: mesesSobrantes,
        extrasPorAños: extrasPorAños,
        extrasPorMeses: extrasPorMeses,
        totalAguinaldo: totalAguinaldo,
        totalAPagar: totalAPagar
    };

    // Pasar datos por URL
    var url = 'resultado.html?nombre=' + encodeURIComponent(nombre) + 
              '&sueldo=' + sueldo + 
              '&meses=' + meses +
              '&años=' + añosCompletos +
              '&mesesSob=' + mesesSobrantes +
              '&extrasAños=' + extrasPorAños +
              '&extrasMeses=' + extrasPorMeses +
              '&aguinaldo=' + totalAguinaldo +
              '&total=' + totalAPagar;
    
    window.location.href = url;
}

function mostrarResultados() {
    // Obtener parámetros de la URL
    var urlParams = new URLSearchParams(window.location.search);
    
    var nombre = urlParams.get('nombre');
    var sueldo = parseFloat(urlParams.get('sueldo'));
    var meses = parseInt(urlParams.get('meses'));
    var años = parseInt(urlParams.get('años'));
    var mesesSob = parseInt(urlParams.get('mesesSob'));
    var extrasAños = parseFloat(urlParams.get('extrasAños'));
    var extrasMeses = parseFloat(urlParams.get('extrasMeses'));
    var aguinaldo = parseFloat(urlParams.get('aguinaldo'));
    var total = parseFloat(urlParams.get('total'));

    if (!nombre) {
        document.getElementById('resultados').innerHTML = 
            '<p style="color: red;">Error: No hay datos para mostrar. Regresa al inicio.</p>';
        return;
    }

    // Mostrar resultados
    document.getElementById('resultados').innerHTML = `
        <div class="resultado-fila">
            <span class="resultado-label">Nombre del Empleado:</span>
            <span class="resultado-valor">${nombre}</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Sueldo Mensual:</span>
            <span class="resultado-valor">$${sueldo.toLocaleString()}</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Total de Meses Trabajados:</span>
            <span class="resultado-valor">${meses} meses</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Años Completos:</span>
            <span class="resultado-valor">${años} años</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Meses Sobrantes:</span>
            <span class="resultado-valor">${mesesSob} meses</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Extras por Años:</span>
            <span class="resultado-valor">$${extrasAños.toLocaleString()}</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Extras por Meses:</span>
            <span class="resultado-valor">$${extrasMeses.toLocaleString()}</span>
        </div>
        <div class="resultado-fila">
            <span class="resultado-label">Total Aguinaldo:</span>
            <span class="resultado-valor">$${aguinaldo.toLocaleString()}</span>
        </div>
        <div class="total-final">
            <div class="resultado-fila">
                <span class="resultado-label">Monto Generado Con Aguinaldo:</span>
                <span class="resultado-valor">$${total.toLocaleString()}</span>
            </div>
        </div>
    `;
}