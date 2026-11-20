# Introduccion a Patrones de Diseño

Este repositorio reune cuatro ejercicios de patrones de diseño escritos en TypeScript.

Todos los ejercicios usan el mismo tema. Se trata de un inventario de equipos informaticos.

## Ejercicios

- ejercicio1.ts: patron Singleton. La clase Inventario tiene una sola instancia en todo el programa.
- ejercicio2.ts: patron Factory. La clase EquipoFactory crea Notebook, Desktop o Servidor segun el tipo pedido.
- ejercicio3.ts: patron Observer. Soporte recibe un aviso cada vez que un equipo cambia de estado.
- ejercicio4.ts: patron Adapter. AdaptadorInventario hace que InventarioViejo funcione con la interfaz Inventario.

## Como ejecutarlos

Hace falta tener Node.js instalado. Cada archivo se ejecuta por separado con este comando:

    npx tsx ejercicio1.ts

Para otro ejercicio se cambia el numero del archivo.

## Configuracion

El archivo tsconfig.json usa el modo estricto de TypeScript. Tambien tiene noEmit activado, asi que el compilador solo revisa los tipos y no genera archivos.
