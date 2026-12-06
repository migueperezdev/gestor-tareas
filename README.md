# Gestor de tareas

Aplicación web para organizar tareas diarias. Permite añadir tareas, seguir su estado y conservar la lista al recargar la página.

## Funcionalidades

- Añadir tareas con el botón **Añadir** o con la tecla **Enter**.
- Marcar una tarea como completada o volver a abrirla pulsando su texto.
- Eliminar una tarea con la papelera o borrar todas las completadas con **Limpiar completadas**.
- Filtrar la lista con **Mostrar todas**, **Solo pendientes** y **Solo completadas**.
- Consultar el total de tareas pendientes y la hora local de creación de cada tarea.
- Guardar automáticamente las tareas, su estado y su hora de creación con `localStorage`.

El contador muestra el total de tareas pendientes con cualquier filtro. Cada navegador conserva sus propias tareas para la dirección desde la que se abre la aplicación.

## Tecnologías y archivos

| Archivo | Función |
| --- | --- |
| `index.html` | Estructura de la página y controles del gestor. |
| `styles.css` | Diseño visual, colores y estilos de las tareas. |
| `app.js` | Gestión de tareas, filtros, contador y almacenamiento local con JavaScript sin frameworks. |

## Cómo ejecutarlo en local

1. Clona o descarga el repositorio y abre la carpeta en Visual Studio Code.
2. Con la extensión **Live Server** instalada, abre `index.html` y pulsa **Go Live**.
3. Añade dos tareas, completa una y recarga la página. Deben aparecer ambas, una tachada, con sus horas originales y el contador en **1**.

## Demo

<!-- Cuando actives GitHub Pages, sustituye la línea siguiente por [Abrir el gestor de tareas](URL-DE-GITHUB-PAGES). -->
Publicación en GitHub Pages pendiente.

## Autor

Miguel Ángel Pérez Rodríguez