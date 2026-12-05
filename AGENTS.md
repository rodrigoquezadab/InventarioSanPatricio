# Reglas del Proyecto Inventario San Patricio

## ⚠️ Directiva de Desarrollo y Alcance (Regla Estricta)
> **REGLA FUNDAMENTAL:**
> Evitar estrictamente cambiar, crear o implementar funcionalidades, textos o componentes que no vayan en directa y exclusiva relación con lo que el usuario solicita puntualmente.
> - No asumir requerimientos no solicitados.
> - No agregar elementos estéticos, decorativos ni funcionales que no hayan sido pedidos de forma explícita.
> - No alterar partes del sistema, código o interfaz fuera del alcance directo de la petición actual.

## Sin borrado desde la app
- La app no tiene ninguna forma de borrar artículos ni fotos (ni botones ni rutas en `server.js`).
- Un artículo que ya no está se marca con el estado **Dado de baja**.
- Si hay que eliminar algo, se hace a mano en `data/articulos.json` y en `fotos/`, y se sube con git.

## Modos
- **Edición local:** `npm start` (http://localhost:3100). Solo Rodrigo registra y edita.
- **Solo lectura:** cualquier hosting estático, como GitHub Pages. La app detecta que no hay servidor y oculta todo lo que modifica datos.
