# Especificación de calculadoras — TuCalcu

Este archivo define el comportamiento esperado de cada calculadora de **TuCalcu** para los apartados **Comerciante** y **Emprendedor**. El agente debe respetar estas funciones, entradas, salidas y acciones rápidas al implementar o modificar cada herramienta.

---

## Apartado Comerciante

### 1. Simulador de cuotas y financiación
- **Propósito:** calcular el valor de cada cuota y el total final de una venta financiada.
- **Entradas:**
  - Monto de venta base.
  - Cantidad de cuotas (por ejemplo: 3, 6, 12, 18 o valor personalizado).
  - Porcentaje de recargo, interés o CFT.
- **Cálculo:**
  - Aplicar el recargo o interés correspondiente al monto base para obtener el total financiado.
  - Dividir el total financiado por la cantidad de cuotas seleccionadas.
- **Salidas:**
  - Valor de cada cuota.
  - Total final financiado.
  - Diferencia en pesos y/o porcentaje respecto al precio base.
- **Acciones rápidas:**
  - Copiar el desglose formateado para enviar por WhatsApp.
  - Agregar o enviar el cálculo al resumen o presupuesto.

### 2. Descuentos y medios de pago
- **Propósito:** comparar precios finales según el medio de pago elegido por el cliente.
- **Entradas:**
  - Precio de lista o precio base.
  - Porcentaje o monto de descuento para efectivo, transferencia o débito.
  - Porcentaje o monto de recargo para tarjeta o financiación.
- **Cálculo:**
  - Calcular el monto final según cada medio de pago configurado.
  - Calcular el ahorro en pesos y/o porcentaje frente al precio de lista.
  - Calcular la diferencia entre pagar al contado/transferencia y pagar con recargo/financiación.
- **Salidas:**
  - Comparativa clara de opciones de pago (efectivo/transferencia, débito, tarjeta/cuotas) con su importe final y ahorro o recargo.
- **Acciones rápidas:**
  - Copiar el resumen de opciones de pago listo para compartir.

### 3. Conversión de divisas
- **Propósito:** convertir montos entre monedas usando cotizaciones de referencia de forma ágil.
- **Entradas:**
  - Monto a convertir.
  - Moneda de origen y moneda de destino (por ejemplo: ARS y USD).
  - Cotización de referencia (por ejemplo: MEP, Blue, Oficial o cotización manual/actualizada).
- **Cálculo:**
  - Convertir el monto de origen a destino según la cotización activa.
  - Permitir invertir el sentido de la conversión (de divisa a pesos o de pesos a divisa).
- **Salidas:**
  - Monto convertido.
  - Cotización aplicada en el cálculo.
  - Referencia rápida de montos habituales.
- **Acciones rápidas:**
  - Copiar el resultado convertido.
  - Tomar el valor convertido como monto base para otros cálculos si corresponde.

---

## Apartado Emprendedor

### 4. Calculadora de precio de venta y margen
- **Propósito:** determinar el precio de venta a partir de los costos, márgenes y recargos, o evaluar el margen real de un precio ya fijado.
- **Entradas:**
  - Costo base del producto o insumo.
  - Porcentaje de margen de ganancia deseado (o multiplicador).
  - Porcentaje de impuestos, comisiones o gastos asociados a la venta.
  - *(Opcional)* Precio de venta objetivo/de mercado para calcular el margen resultante.
- **Cálculo:**
  - Calcular el precio de venta sugerido contemplando el margen buscado y los porcentajes de impuestos/comisiones/costos asociados.
  - Calcular la ganancia neta estimada y el margen real resultante.
- **Salidas:**
  - Precio de venta sugerido.
  - Ganancia neta estimada.
  - Margen real resultante y desglose de costos/comisiones.
- **Acciones rápidas:**
  - Fijar o guardar el resultado.
  - Copiar el desglose para presupuesto.

### 5. Calculadora de impresión 3D y resina
- **Propósito:** calcular el costo de fabricación y el precio sugerido de piezas de impresión 3D y resina sin omitir materiales, tiempos ni posprocesado.
- **Entradas:**
  - Selector de tipo de material: **Filamento** o **Resina**.
  - **Material:** peso en gramos (filamento) o volumen en mililitros (resina), costo por kilo o litro, y margen/porcentaje extra por fallas, purgas o mermas.
  - **Tiempo y máquina:** horas de impresión y costo por hora (consumo eléctrico + desgaste/amortización de equipo o lavado/curado).
  - **Posprocesado y extras:** tiempo o mano de obra, insumos auxiliares (como alcohol, guantes, lija o pintura) y packaging o extras.
  - **Ganancia:** porcentaje de margen o multiplicador sobre el costo total de fabricación.
- **Cálculo:**
  - Calcular costo de material (incluyendo margen por fallas/mermas).
  - Calcular costo de uso/desgaste de máquina según horas de impresión.
  - Calcular costo de posprocesado y extras.
  - Sumar los rubros para obtener el costo total de fabricación y aplicar el margen/multiplicador para hallar el precio de venta sugerido y la ganancia neta estimada.
- **Salidas:**
  - Costo de material.
  - Costo de máquina.
  - Costo de posprocesado y extras.
  - Costo total de fabricación.
  - Ganancia neta estimada y precio de venta sugerido.
  - Porcentajes de participación de cada rubro en el total.
- **Acciones rápidas:**
  - Generar un resumen o presupuesto de producción listo para copiar o enviar por WhatsApp.
  - Descargar o guardar el comprobante/resumen si la vista lo contempla.

---

## Reglas generales para el agente al implementar estas calculadoras
- Mantener los cálculos reactivos y claros, evitando campos confusos o fórmulas ocultas.
- Formatear los importes en moneda de forma consistente y legible.
- Respetar las indicaciones de `INSTRUCCIONES.md` y las referencias visuales en `referencias\` (`Index.jpeg`, `apartadocomercial.jpeg` y `apartadoemprendedor.jpeg`).