# Explicación del Feature Extra: "El Oráculo del Goblin"

Este feature adicional ha sido implementado para mejorar el valor del MVP de **Azeroth Market Watch**, proporcionando a los usuarios una recomendación rápida de compra o venta basada en el análisis de datos históricos.

## 1. El Concepto
"El Oráculo del Goblin" es un sistema de análisis predictivo simple que compara el precio actual de un ítem con su promedio histórico registrado. Su objetivo es ayudar al usuario a identificar oportunidades de mercado de un vistazo, sin necesidad de analizar profundamente la gráfica.

## 2. Lógica de Negocio
La lógica se ha implementado en el frontend (`DashboardComponent`) utilizando Angular Signals y datos reales del historial:

- **Cálculo del Promedio:** Cada vez que se selecciona un ítem, el componente recupera el historial de precios desde el backend y calcula la media aritmética de todos los puntos de datos disponibles.
- **Detección de Estado:**
    - **¡Ganga! (Comprar):** Se activa si el precio actual es inferior al promedio (con un margen de tolerancia del 1% para evitar falsos positivos).
    - **Inflado (Vender):** Se activa si el precio actual es superior al promedio.
    - **Estable:** Se activa si el precio oscila cerca del promedio dentro de un margen del 1%.

## 3. Implementación Técnica
- **Reactividad:** Se utiliza un `computed signal` de Angular (`oracleStatus`) que se recalcula automáticamente cuando cambian los datos del ítem seleccionado o el promedio calculado.
- **UI/UX:** Se ha diseñado una insignia (badge) personalizada integrada en el encabezado del ítem. Los estilos usan variables de color que respetan la estética de "Grimorio Antiguo":
    - Verde Esmeralda para Gangas.
    - Rojo Sangre para Precios Inflados.
    - Gris Piedra para Estabilidad.

## 4. Beneficios para el MVP
- **Accionabilidad:** El usuario recibe una sugerencia directa (Comprar/Vender).
- **Interpretación Rápida:** Refuerza la utilidad de la gráfica histórica con una conclusión visual inmediata.
- **Estética Inmersiva:** La terminología y el diseño se mantienen fieles al lore de fantasía del proyecto.
