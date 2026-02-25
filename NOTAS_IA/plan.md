# Plan de Acción - Azeroth Market Watch (Frontend)

Este documento detalla los pasos para construir la interfaz del monitor de precios con estética de Grimorio Antiguo.

## Fase 1: Configuración de Entorno y Estilos Base
1.  **Inicialización de Angular:** Crear el proyecto con arquitectura Standalone.
2.  **Instalación de Librerías:** `ng2-charts` y `chart.js` para las gráficas.
3.  **Configuración de Visuales (Ancient Grimoire):**
    *   Importación de Google Fonts.
    *   Implementación de variables SCSS para colores (Leather, Parchment, Gold).
    *   Creación de texturas y efectos de bordes en CSS puro.
    *   Configuración de mixins reutilizables para el estilo de "página".

## Fase 2: Infraestructura de Datos
1.  **Servicio de Mercado:** Creación de `MarketService` para consumir los endpoints de `items`, `history` y `alerts`.
2.  **Modelos:** Definición de interfaces TypeScript para los datos de los ítems y el historial de precios.
3.  **Manejo de Estados:** Uso de RxJS para gestionar la selección de ítems y la carga de datos reactiva.

## Fase 3: Componentes de la Interfaz
1.  **Selector de Ítems:** Implementación de un buscador/selector con estilo medieval.
2.  **Gráfica de Tendencias:** Integración de `ng2-charts` para mostrar la evolución del precio en 7 días.
3.  **Sistema de Alertas:**
    *   Lógica para detectar caídas de precio > 20%.
    *   Implementación de animaciones de destello dorado (@keyframes).
    *   Visualización de banners/toasts de alerta.

## Fase 4: Pulido y Verificación
1.  **Refinamiento UX:** Asegurar que las transiciones sean suaves y la legibilidad sea buena a pesar del estilo gótico.
2.  **Sincronización con el Backend:** Verificar que las URL de los endpoints coincidan con la documentación.
3.  **Optimización:** Limpieza de código y verificación de rendimiento.
