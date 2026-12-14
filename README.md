# Corte&Estilo — Reservas de peluquería (Frontend)

Sitio de una peluquería con reserva de turnos en línea y panel de administración para ver y cancelar reservas y gestionar usuarios.

**[Demo en línea](https://peluqueria-theta.vercel.app)** · [Backend (API en Node.js)](https://github.com/ErikaHolzm/backend-peluqueria)

## Probar la demo

Reservar no pide cuenta. Para el panel, entrá por **«Acceso del personal»** (al pie de la página) y tocá «Entrar como administrador de prueba», o usá `admin.demo@example.com` / `AdminDemo-2026`.

## Qué hace

- **Reservar turno:** el formulario solo ofrece días desde hoy y los turnos libres de ese día (cada 30 minutos, de 9:00 a 18:00); los ocupados aparecen deshabilitados y los domingos se avisa que el local está cerrado.
- **Los clientes reservan sin cuenta.** Las cuentas son solo para el personal del salón y las crea un administrador desde «Equipo».
- **Panel del personal:** reservas activas ordenadas por fecha, con opción de cancelarlas. Las que entraron desde la última visita se marcan como «Nueva» y el menú muestra cuántas hay.
- **Equipo (solo administrador):** lista del personal, alta de cuentas con rol (personal o administrador) y edición.
- Login con JWT; páginas de servicios, nosotros y contacto con mapa.
- Diseño responsive renovado: tipografías Cormorant Garamond e Inter, slider con fundido y pausa al pasar el mouse, menú desplegable en el celular.

## Tecnologías

React, React Router, Axios y Vite. Publicado en Vercel; la dirección del backend sale de `VITE_API_URL`.

## Cómo correrlo

```bash
npm install
npm run dev        # usa el backend local en http://localhost:3001
```

## Hallazgos de pruebas

| Caso probado | Resultado | Estado |
| --- | --- | --- |
| Reservar con una fecha pasada | Mostraba «¡Reserva realizada con éxito!» aunque no se guardaba nada | Corregido: se muestra el motivo real |
| Elegir hora | Se podía escribir cualquier hora (por ejemplo 23:00) aunque el local atiende de 9 a 18 | Corregido: lista de turnos libres |
| Reservar un turno ya tomado | Se guardaban dos reservas a la misma hora | Corregido: el turno aparece ocupado y el servidor responde 409 |
| Iniciar sesión | Se quedaba en la pantalla de login con un aviso | Corregido: lleva a reservas (admin) o al formulario (cliente) |
| Abrir la demo publicada | No funcionaba: el backend estaba escrito como `localhost` en 6 lugares | Corregido: una sola variable de entorno |
| Ver las reservas como admin | No había pantalla para verlas | Agregada, con cancelación |
| Elegir servicio al reservar | La página de servicios mostraba 6 y el formulario ofrecía 3 | Corregido: una sola lista compartida (y la misma en el backend) |
| Revisar el diseño | Los estilos de la lista de usuarios cambiaban todos los botones y títulos del sitio, la página «Acerca de» tenía texto de relleno (Lorem ipsum) y la pestaña decía «Vite + React» | Corregido en el rediseño |

Los problemas de seguridad encontrados en la API están en el [README del backend](https://github.com/ErikaHolzm/backend-peluqueria#hallazgos-de-pruebas).
