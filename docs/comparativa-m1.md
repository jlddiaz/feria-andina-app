# Comparativa M1 • calcularTotal

## Herramientas usadas
- Herramienta A: Copilot
- Herramienta B: Antigravity

## Comparación
| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 54 seg. | 1m 18seg. |
| Correcciones necesarias | 2 | 1 |
| Tests (¿pasan? ¿cubren casos borde?) | si, pero no cubre todos los casos borde | si, pero no cubre todos los casos borde |
| Fidelidad a AGENTS.md | si | si |

# Copilot
- Primer iteración.
![alt text](image.png)
- Segunda iteración.
![alt text](image-1.png)
- Tercer iteración.
![alt text](image-2.png)
# Antigravity
- Primer iteración.
![alt text](image-3.png)
- Segunda iteración.
![alt text](image-4.png)
Test generados por las herramientas
- Copilot

![alt text](image-5.png)
- Antigravity

![alt text](image-6.png)
## Qué acepté, qué corregí y por qué
Copilot: cuando use esta herramienta acepte la función creada y sus test correspondientes. La herramienta creo la función de forma correcta validando la cantidad y lanzando una excepción en caso de que fuese negativa. En el prompt se especificó que el descuento debía estar entre 0 y 1 pero la herramienta no realizo la validación para este caso y tampoco agrego su test correspondiente. Esto se corrigió para cumplir con lo que se especificó en el prompt. Otra corrección necesaria fue la del precio para que este sea un valor positivo.

Antigravity: cuando use esta herramienta acepte la función creada y sus test correspondientes. La herramienta creo la función de forma correcta validando la cantidad, precio y descuento. Solicite a la herramienta la inclusión de los test referidos al precio y para que se compruebe que el descuento se encuentre dentro del rango. Hice esta corrección debido a que son casos bordes que no estaban contemplados en el prompt inicial pero ya habían sido agregadas las validaciones en el método por la herramienta.

## Un caso borde que el prompt no contemplaba
El prompt no contemplaba el caso en que el precio sea un valor negativo, tampoco contempla que la cantidad sea un valor decimal.

## Para qué tarea usaría cada herramienta
Antigravity lo usaría mas para crear funcionalidades completas y Copilot lo usaría como asistente de programación.
