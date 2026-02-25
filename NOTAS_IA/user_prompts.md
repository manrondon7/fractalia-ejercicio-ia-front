# User Prompts - Azeroth Market Watch

1. **Prompt 1:**
> crea una carpeta llamada NOTAS_IA donde dejes 2 archivos plan.md donde especifiques el plan paso a paso para lograr el objetivo, el archivo user_prompts.md con todos mis prompts de forma integra y ordenado de forma sucesiva
> 
> Actúa como un Senior Angular Developer. Necesito que programes el frontend para una aplicación llamada "Azeroth Market Watch", un monitor de precios de mercado para ítems de World of Warcraft.
> 
> Restricciones Técnicas:
> Framework: Angular (usa Standalone Components y sintaxis moderna de control de flujo @if, @for).
> Estilos: SCSS puro (sin librerías pesadas como Material para no romper el diseño personalizado).
> Gráficas: Usa ng2-charts (Chart.js) para renderizar una línea de tendencia de precios.
> Datos: el backend esta en @[azeroth-backend] y hay uan documentacion de uso de cada endpoint en @[azeroth-backend/NOTAS_IA/documentation.md]
> 
> Requisitos Visuales (Estilo "Ancient Grimoire"):
> Genera el SCSS necesario para que la UI parezca un grimorio antiguo.
> Fondo general con color de cuero oscuro (ej. #2b1d14 o similar) con un sutil efecto de textura (puedes usar un patrón CSS de ruido o gradientes).
> Contenedores tipo "páginas de pergamino" con bordes dorados (ej. #d4af37), esquinas estilizadas si es posible, y sombras profundas (box-shadow).
> Importa una fuente gótica/fantasía de Google Fonts (como 'Cinzel' o 'UnifrakturMaguntia') para los encabezados, y una fuente legible con serifas (como 'Merriweather') para los datos.
> 
> Funcionalidad Principal:
> Buscador/Selector: Un input o select para elegir un ítem de WoW (ej. "Loto Negro", "Mena de Torio", "Tela Rúnica").
> Gráfica Histórica: Al seleccionar un ítem, mostrar un gráfico de líneas con la evolución de su precio (en monedas de oro) en los últimos 7 días.
> 
> Retos Específicos:
> Reto Vibe (Alerta de Precio): Implementa un sistema de alerta. Si en el array de datos mockeados el precio más reciente cae drásticamente (ej. más de un 20% respecto al anterior), envuelve el contenedor principal en un destello dorado intermitente (usa @keyframes en SCSS) y muestra un mensaje de alerta tipo toast o banner.
> 
> Prioriza código limpio, reactividad con RxJS y un CSS visualmente impactante.

2. **Prompt 2:**
> vamos a ejecutar el plan que tenemos en @[NOTAS_IA/plan.md], es importante que cada uno de mis propts se sigan guardando ordenadamente en @[NOTAS_IA/user_prompts.md]  sin modificar los prompts anteriores.
> 
> toda la documentacion para conectar con el backend esta en @[azeroth-backend/NOTAS_IA/documentation.md] 

3. **Prompt 3:**
> vamos a hacer un feature extra para el mvp, registra el propmt en @[azeroth-frontend/NOTAS_IA/user_prompts.md]  del front y en el @[azeroth-backend/NOTAS_IA/user_prompts.md] del back vamos a trabajar en:
> 
> Feature Extra - "El Oráculo del Goblin": Agrega lógica en el componente para calcular la media de los precios históricos. Muestra una pequeña insignia estilizada junto al nombre del ítem que diga: "¡Ganga! (Comprar)" si el precio actual está por debajo de la media, "Inflado (Vender)" si está por encima, o "Estable".

4. **Prompt 4:**
> en base al ultimo propmpt con la mejora extra crea un nuevo archivo llamada explicacion_feature_adicional.md en @[azeroth-frontend/NOTAS_IA] y en @[azeroth-backend/NOTAS_IA] y registra este ultimo prompt en @[azeroth-backend/NOTAS_IA/user_prompts.md]  y @[azeroth-frontend/NOTAS_IA/user_prompts.md] 
