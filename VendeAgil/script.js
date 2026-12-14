// VendeAgil - Script de lógica de calculadoras
// Basado en las especificaciones de calculadora.md

/* ============================================================================
   Cálculos de Merciante
   ============================================================================ */

// 1. SIMULADOR DE CUOTAS Y FINANCIACIÓN
/**
 * Cálculo del valor de cada cuota y el total final de una venta financiada
 * 
 * Entradas:
 * - MontaVenta: Número (monto de venta base)
 * - CantidadCuotas: Número (3, 6, 12 o 18)
 * - Recargo: Número por ciento del recargo/interés
 * 
 * Cálculo:
 * - Total financiado = monta * (1 + recargo/100)
 * - Cuota = total finaciado / cantidad de cuotas
 * - Diferencia = total financiado - monta
 * 
 * Salidas:
 * - Valor de cada cuota
 * - Total final financiado
 * - Diferencia en pesos
 */

function simularCuotas(monta, cantidadCuotas, recargo) {
    const totalFinanciado = monta * (1 + recargo / 100);
    const cuota = totalFinanciado / cantidadCuotas;
    const diferencia = totalFinanciado - monta;
    const porcentajeDiferencia = ((diferencia / monta) * 100).toFixed(1);
    
    return {
        cuota: cuota.toFixed(2),
        totalFinanciado: totalFinanciado.toFixed(2),
        diferencia: diferencia.toFixed(2),
        porcentaje: percentageDiferencia
    };
}

/**
 * Acción rápida: Copiar el desglose formateado para WhatsApp
 */
function copiarWhatsAppCuotas(desglose) {
    navigator.clipboard.writeText(desglose).then(() => {
        alert('¡Texto copiado al portapapeles para WhatsApp!');
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
}

// 2. DESCUENTOS Y MEIOS DE PAGO
/**
 * Compara precios finales según el medio de pago elegido
 * 
 * Entradas:
 * - PrecioLista: Número (precio de lista)
 * - DescuentoContado: Porcentaje de descuento para efectivo/transferencia
 * - RecargoTarjeta: Porcentaje de recargo para tarjeta/financiación
 * 
 * Cálculo:
 * - Pago contado = precio * (1 - descuento/100)
 * - Pago tarjeta = precio * (1 + recargo/100)
 * - Ahorro contado = precio - pago contado
 * - Recargo tarjeta = precio * (recargo/100)
 * 
 * Salidas:
 * - Comparativa de opciones con importes finales y ahorros
 */

function calcularPagos(precioLista, descuentoContado, recargoTarjeta) {
    const pagoContado = precioLista * (1 - descuentoContado / 100);
    const pagoTarjeta = precioLista * (1 + recargoTarjeta / 100);
    const ahorroContado = precioLista - pagoContado;
    const recargoTarjetaValor = precioLista * (recargoTarjeta / 100);
    
    return {
        metodoContado: {
            nombre: 'Efectivo / Transferencia',
            total: pagoContado.toFixed(2),
            ahorro: -ahorroContado.toFixed(2)
        },
        metodoTarjeta: {
            nombre: 'Tarjeta / Financiación',
            total: pagoTarjeta.toFixed(2),
            recargo: recargoTarjetaValor.toFixed(2)
        }
    };
}

/**
 * Acción rápida: Copiar resumen de opciones de pago
 */
function copiarWhatsAppPagos(resumen) {
    navigator.clipboard.writeText(resumen).then(() => {
        alert('¡Resumen copiado al portapapeles para WhatsApp!');
    });
}

// 3. CONVERSIÓN DE DIVISAS
/**
 * Convierte montos entre monedas usando cotización MEP
 * 
 * Entradas:
 * - Monto: Número a convertir
 * - MonedaOrig: Origen (ARS, USD, EUR, MXN)
 * - MonedaDest: Destino (inverso de origen)
 * - CotizacionMEP: Cotización MEP (ej: 2100 ARS por 1 USD)
 * 
 * Cálculo:
 * - Para ARS->USD: monto / cotizacionMEP
 * - Para USD->ARS: monto * cotizacionMEP
 * - Para EUR/USD: aproximación basada en MEP
 * 
 * Salidas:
 * - Monto convertido
 * - Cotización aplicada
 */

function convertirDivisas(monto, monedaOrig, monedaDest, cotizacionMEP) {
    let resultado, texto;
    
    if (monedaOrig === 'ARS' && monedaDest === 'USD') {
        resultado = monto / cotizacionMEP;
        texto = `${monto.toLocaleString()} ARS = $${resultado.toFixed(4)} USD`;
    } else if (monedaOrig === 'USD' && monedaDest === 'ARS') {
        resultado = monto * cotizacionMEP;
        texto = `$${monto.toLocaleString()} USD = ${resultado.toLocaleString()} ARS`;
    } else if (monedaOrig === 'EUR' && monedaDest === 'USD') {
        // MEP ~2100 = 1 EUR aproximación
        resultado = monto * (2100 / cotizacionMEP);
        texto = `${monto} EUR = $${resultado.toFixed(4)} USD (Cot: MEP)`;
    } else if (monedaOrig === 'MXN' && monedaDest === 'USD') {
        // MEP ~2100 = 1 MXN aproximación
        resultado = monto * (2100 / cotizacionMEP);
        texto = `${monto} MXN = $${resultado.toFixed(4)} USD`;
    } else {
        texto = 'Cotización MEP actualizada: ' + cotizacionMEP;
    }
    
    return { resultado: resultado.toFixed(4), texto };
}

/**
 * Acción rápida: Copiar resultado convertido
 */
function copiarWhatsAppDivisas(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        alert('¡Texto copiado al portapapeles para WhatsApp!');
    });
}

/* ============================================================================
   Cálculos de Emprendedor
   ============================================================================ */

// 4. CÁLCULADOR DE PRECIO DE VENTA Y MARGEN
/**
 * Determina precio de venta y margen de ganancia
 * 
 * Entradas:
 * - CostoBase: Número (costo del producto)
 * - margenGanancia: Porcentaje deseado de ganancia
 * - impuestos: Porcentaje de impuestos/comisiones
 * 
 * Cálculo:
 * - PrecioConMargen = costo * (1 + margen/100)
 * - PrecioFinal = PrecioConMargen * (1 + impuestos/100)
 * - GananciaNeta = PrecioFinal - costo
 * - margenReal = (GananciaNeta / PrecioFinal) * 100
 * 
 * Salidas:
 * - Precio de venta sugerido
 * - Ganancia neta estimada
 */

function calcularPrecioVenta(costoBase, margenGanancia, impuestos) {
    const precioConMargen = costoBase * (1 + margenGanancia / 100);
    const precioFinal = precioConMargen * (1 + impuestos / 100);
    const gananciaNeta = precioFinal - costoBase;
    const margenReal = ((gananciaNeta / precioFinal) * 100).toFixed(2);
    
    return {
        precioSugerido: precioFinal.toFixed(2),
        gananciaNeta: gananciaNeta.toFixed(2),
        margenReal: margenReal,
        desglose: [
            { item: 'Costo base', valor: costoBase.toFixed(2) },
            { item: 'Margen (' + margenGanancia + '%)', valor: (precioConMargen - costoBase).toFixed(2) },
            { item: 'Impuestos (' + impuestos + '%)', valor: (precioFinal - precioConMargen).toFixed(2) }
        ]
    };
}

/**
 * Acción rápida: Fijar o guardar resultado
 */
function calcularPrecioVentaFinal(result) {
    // Implementar funcionalidad de guardar en localStorage si se requiere
    console.log('Precio calculado:', result);
}

function copiarWhatsAppPrecio(resumen) {
    navigator.clipboard.writeText(resumen).then(() => {
        alert('¡Resumen copiado al portapapeles para WhatsApp!');
    });
}

// 5. CÁLCULADOR DE IMPRESIÓN 3D Y RESINA
/**
 * Calcula costo de fabricación y precio sugerido de piezas 3D
 * 
 * Entradas:
 * - tipoMaterial: 'filamento' o 'resina'
 * - materialCantidad: gramos (filamento) o ml (resina)
 * - materialCosto: costo por kilo/litro
 * - mermaMaterial: Porcentaje extra por fallas/mermas
 * - horasImpresion: horas de impresión
 * - costoHora: costo por hora de máquina
 * - posprocesadoHorias: horas de posprocesado
 * - extrasMonto: insumos auxiliares y packaging
 * - margenProducto: Porcentaje de ganancia
 * 
 * Cálculo:
 * - CostoMaterial = cantidad * (costoUnitario/1000) * (1 + merma/100)
 * - CostoMachina = horas * costoHora
 * - CostoPosprocesado = posprocesadoHorias * 10
 * - CostoTotal = suma todos los rubros
 * - PrecioSugerido = CostoTotal * (1 + margenProducto/100)
 * - GananciaNeta = PrecioSugerido - CostoTotal
 * 
 * Salidas:
 * - Costo por rubro
 * - Costo total de fabricación
 * - Precio sugerido y ganancia neta
 * - Porcentajes de participación
 */

function calcularImpresion3D(tipoMaterial, materialCantidad, materialCosto, mermaMaterial, 
                           horasImpresion, costoHora, posprocesadoHorias, extrasMonto, margenProducto) {
    
    // Calcular costo de material
    let costoMaterial = materialCantidad * (materialCosto / 1000) * (1 + mermaMaterial / 100);
    
    // Costo máquina (desgaste eléctrico + amortización)
    const costoMachina = horasImpresion * costoHora;
    
    // Costo posprocesado
    const costoPosprocesado = posprocesadoHorias * 10; // $10/hora promedio
    
    // Costo total de fabricación
    const costoTotal = costoMaterial + costoMachina + costoPosprocesado + extrasMonto;
    
    // Precio con margen
    const precioSugerido = costoTotal * (1 + margenProducto / 100);
    const gananciaNeta = precioSugerido - costoTotal;
    
    // Porcentajes de cada rubro
    const porcentajeMaterial = ((costoMaterial / costoTotal) * 100).toFixed(1);
    const porcentajeMachina = ((costoMachina / costoTotal) * 100).toFixed(1);
    const porcentajePosprocesado = ((costoPosprocesado / costoTotal) * 100).toFixed(1);
    const porcentajeExtras = ((extrasMonto / costoTotal) * 100).toFixed(1);
    
    return {
        costoMaterial,
        costoMachina,
        costoPosprocesado,
        costoTotal,
        precioSugerido,
        gananciaNeta,
        desglose: [
            { item: 'Material', valor: costoMaterial.toFixed(2), porcentaje: percentageMaterial },
            { item: 'Uso Máquina', valor: costoMachina.toFixed(2), porcentaje: porcentajeMachina },
            { item: 'Posprocesado', valor: costoPosprocesado.toFixed(2), porcentaje: porcentajePosprocesado },
            { item: 'Extras', valor: extrasMonto.toFixed(2), porcentaje: porcentajeExtras }
        ]
    };
}

/**
 * Acción rápida: Generar presupuesto listo para copiar
 */
function copiarWhatsAppImpresion(resumen) {
    navigator.clipboard.writeText(resumen).then(() => {
        alert('¡Presupuesto copiado al portapapeles para WhatsApp!');
    });
}
