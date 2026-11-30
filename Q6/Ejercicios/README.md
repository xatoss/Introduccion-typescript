# Introducción a TypeScript

Ejercicios de iniciación a TypeScript realizados en el módulo de Desarrollo Web en Entorno Cliente (2º DAW, IES Camp de Morvedre).

## Qué practica cada ejercicio

| Archivo         | Contenido                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------- |
| `index.ts`      | Primer programa: compilar TypeScript y ejecutarlo con Node.js                             |
| `area.ts`       | Parámetros sin tipo frente a parámetros tipados, y borrado de tipos al compilar           |
| `ejercicio2.ts` | Tipos básicos e inferencia de tipos                                                       |
| `ejercicio3.ts` | `null` y `undefined` en modo estricto: operadores `??` y `?.` con `localStorage` y el DOM |
| `ejercicio4.ts` | Funciones tipadas, interfaces y métodos de arrays (`filter`, `reduce`, `find`)            |

## Tecnologías

- TypeScript en modo estricto
- Node.js 24

## Cómo ejecutarlo

```bash
cd Q6/Ejercicios
npm install
npx tsc
node dist/ejercicio4.js
```

El ejercicio 3 usa el DOM y `localStorage`, que solo existen en el navegador, por lo que no se puede ejecutar con Node.js.

## Autor

Antoni Josep Calatayud Moltó
