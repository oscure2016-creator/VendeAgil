# VendeAgil

**Applicación web ágil para comerciantes y emprendedores**

Esta aplicación web permite realizar cálculos profesionales para:
- **Comerciantes**: Simulador de cuotas, descuentos y conversión de divisas
- **Emprendedores**: Calculadora de precio de venta y margen, producción 3D

## Características

### Apartado: COMERCIANTE

#### 1. Simulador de Cuotas y Financiación
- Calcular valor de cada cuota
- Total final financiado
- Diferencia respecto al precio base
- **Acción rápida**: Copiar a WhatsApp

#### 2. Descuentos y Medios de Pago
- Comparar precios según método de pago
- Efectivo/Transferencia vs Tarjeta/Financiación
- Ahorro o recargo por opción
- **Acción rápida**: Copiar resumen a WhatsApp

#### 3. Conversión de Divisas
- Convertir montos entre monedas
- Cotización MEP referencia
- Convertir de pesos a divisas y viceversa
- **Acción rápida**: Copiar resultado a WhatsApp

---

### Apartado: EMPRENDERedor

#### 4. Calculadora de Precio y Margen
- Determinar precio de venta con margen deseado
- Calcular ganancia neta y margen real
- Considerar impuestos y comisiones
- **Acción rápida**: Fijar resultado, copiar a WhatsApp

#### 5. Calculadora de Impresión 3D y Resina
- Filamento y Resina
- Costo por kilo/litro con margen por fallas
- Tiempo de impresión y costo por hora
- Posprocesado y extras
- **Acción rápida**: Copiar presupuesto a WhatsApp

---

## Estructura del Proyecto

```
VendeAgil/
├── index.html          # Página principal con todas las calculadoras
├── styles.css          # Estilos CSS para diseño responsive
├── script.js           # Lógica de calculadoras y funcionalidades
└── assets/             # Imágenes de referencia y recursos
```

## Cómo Usar

1. **Comerciante**
   - Simulador de Cuotas: Ingresa monto, cantidad de cuotas y porcentaje de recargo
   - Descuentos: Compara precios según método de pago
   - Divisas: Convierte montos usando cotización MEP

2. **Emprendedor**
   - Precio y Margen: Calcula precio sugerido con tu margen deseado
   - Impresión 3D: Calcula costo completo incluyendo materiales, máquina, posprocesado

## Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript con soporte para Clipboard API

## Referencias

Imágenes de referencia en: `referencias/`
- Index.jpeg
- Apartadocomercial.jpeg
- Apartadoemprendedor.jpeg

## Reglas de Desarrollo

✅ Respetar la estructura visual de las referencias
✅ Formatear montos de forma clara
✅ Ofrecer opción de copiar a WhatsApp
✅ Mantener nombres de apartados exactos
✅ Evitar sistemas contables complejos

## Contribuciones

Las sugerencias de mejora son bienvenidas.
