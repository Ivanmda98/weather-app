# App Clima Basica

Proyecto para practicar JavaScript consumiendo una API y mostrando datos del clima.

## Objetivo

Construir una aplicacion que permita:

- escribir el nombre de una ciudad
- buscar su clima actual
- mostrar temperatura
- mostrar descripcion del clima
- mostrar una sensacion termica o humedad
- mostrar mensajes de error si algo falla

## Archivos del proyecto

- `index.html`
  Aqui vas a crear la estructura de la app.
  Piensa en:
  - un titulo
  - un input para la ciudad
  - un boton para buscar
  - una tarjeta o contenedor para mostrar el resultado
  - un espacio para mensajes de error o carga

- `styles.css`
  Aqui vas a dar estilo a la aplicacion.
  Puedes practicar:
  - tarjetas
  - distribucion
  - estados vacios
  - estados de error
  - responsive basico

- `script.js`
  Aqui ira la logica.
  Puedes practicar:
  - capturar el valor de un input
  - escuchar eventos
  - usar `fetch`
  - trabajar con `async/await`
  - leer JSON
  - renderizar datos en el DOM
  - manejar errores

## Sugerencia de pasos

1. Crea el HTML basico con un input, un boton y un contenedor de resultados.
2. Captura el nombre de la ciudad escrita por el usuario.
3. Crea una funcion para consultar una API del clima.
4. Usa `fetch` para pedir los datos.
5. Convierte la respuesta a JSON.
6. Muestra en pantalla el nombre de la ciudad y la temperatura.
7. Agrega mas datos como humedad o descripcion.
8. Si la ciudad no existe, muestra un mensaje de error.
9. Si la peticion tarda, muestra un mensaje de carga.

## Retos extra

- mostrar iconos del clima
- cambiar el fondo segun el clima
- guardar la ultima ciudad buscada
- permitir buscar con la tecla `Enter`
- mostrar varios dias si la API lo permite

## Meta de aprendizaje

Con este proyecto vas a practicar:

- DOM
- eventos
- `fetch`
- `async/await`
- APIs
- manejo de errores
- renderizado dinamico
