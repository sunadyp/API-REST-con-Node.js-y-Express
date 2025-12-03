Instrucciones para ejecutar el proyecto
Para poner en marcha la aplicación desarrollada en el curso, sigue este procedimiento detallado.

Asegúrate de Tener las Utilidades Clave Antes de comenzar, es fundamental que tu entorno de trabajo disponga de las siguientes herramientas: Node.js (Esto incluye automáticamente al gestor de paquetes npm). Express (Este framework se añadirá en un paso posterior dentro de la estructura de tu proyecto).

Puedes confirmar sus versiones instaladas ejecutando estos comandos en tu terminal: node -v npm -v

Prepara el Espacio del Proyecto Colócate en un directorio vacío y allí inicia la creación de tu proyecto. Esto se logra con el siguiente comando: npm init -y Este comando generará de inmediato el archivo esencial de configuración llamado package.json.

Incorpora el Framework Express Dentro del mismo directorio donde inicializaste el proyecto, instala el framework Express: npm install express

Arranca la Aplicación Una vez que el archivo principal de tu aplicación esté listo (probablemente nombrado como app.js o server.js), tienes varias formas de iniciar su ejecución:

Opción A (Depende del Nombre del Archivo): node app.js O bien: node server.js Opción B (Usando el Script dev): npm run dev Nota: Esta última opción solo funcionará si has definido previamente el parámetro "dev" dentro de la sección de scripts en tu archivo package.json.

Comprueba el Acceso Para verificar que el servidor está funcionando correctamente, abre cualquier navegador web e introduce la siguiente dirección: http://localhost:3000

Prueba la Interfaz de Programación (API) (Alternativa) Como un paso adicional para la verificación, después de levantar el servidor, puedes emplear la aplicación Postman. Esta herramienta te permite enviar peticiones HTTP de diferente índole (como GET, POST, PUT, DELETE, etc.) a tus rutas (endpoints) de la API para confirmar que las respuestas son las esperadas.
