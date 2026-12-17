Manipulación del DOM en JavaScript
1. ¿Qué es la manipulación del DOM?
La manipulación del DOM (Document Object Model) es el proceso que permite a JavaScript acceder, modificar, agregar o eliminar elementos de una página web HTML sin necesidad de recargarla.

Gracias al DOM podemos cambiar textos, colores, imágenes y contenidos de una página web de forma dinámica.

2. ¿Qué métodos se utilizan para capturar datos del DOM?
JavaScript cuenta con diferentes métodos para seleccionar y obtener información de los elementos HTML:

getElementById(): permite seleccionar un elemento por su identificador ID.

getElementsByClassName(): permite seleccionar elementos por su nombre de clase.

getElementsByTagName(): permite seleccionar elementos por su etiqueta HTML.

querySelector(): selecciona el primer elemento que coincida con un selector CSS.

querySelectorAll(): selecciona todos los elementos que coincidan con un selector CSS.

3. ¿Cómo insertar datos en el DOM?
Para insertar información en una página web se utilizan diferentes propiedades y métodos de JavaScript:

textContent: permite insertar o cambiar textos.

innerHTML: permite insertar contenido HTML.

createElement(): permite crear nuevos elementos HTML.

appendChild(): permite agregar elementos dentro de otro elemento.

append(): permite agregar texto o elementos al final de un contenedor.

Ejemplo práctico:
<h1 id="titulo">Hola</h1>
let titulo = document.getElementById("titulo");

titulo.textContent = "Bienvenidos a JavaScript";
La manipulación del DOM es una herramienta fundamental de JavaScript porque permite crear páginas web dinámicas e interactivas. Nos ayuda a capturar información de los usuarios, modificar contenidos y agregar nuevos elementos HTML sin tener que actualizar toda la página.



