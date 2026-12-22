# Funcional — Portfolio personal (cambio de sección con la rueda)

## 1. Objetivo
Web personal de **Alvaro del Valle** para presentarme como freelance (webs y apps deportivas para clubes y entrenadores) y mostrar mis proyectos. La navegación principal es con la **rueda del ratón**: cada giro hace aparecer la siguiente sección, como en una web moderna de pantalla única.

## 2. Comportamiento de la navegación (sin scroll)
- La web es **una sola pantalla fija**: no hay barra de scroll ni página que se desplace.
- Solo se ve **una sección a la vez**, ocupando el 100% de la ventana.
- Al girar la rueda del ratón, la sección actual **sale con una animación y entra la siguiente** (fundido, deslizamiento o zoom suave). Rueda hacia abajo = siguiente, hacia arriba = anterior.
- Un giro de rueda cambia **solo una sección**: mientras dura la animación (~0,8 s) se ignoran más giros, para evitar saltos.
- Cada sección tiene una animación de entrada de sus elementos (título, textos y tarjetas aparecen escalonados).
- Primera sección: la rueda hacia arriba no hace nada. Última: la rueda hacia abajo no hace nada.
- Indicador lateral de puntos con la sección activa (clicable).
- Teclado: flechas arriba/abajo y AvPág/RePág.
- Móvil/táctil: swipe vertical con el mismo efecto.
- Si el usuario tiene "reducir movimiento" activado, el cambio es instantáneo, sin animación.
- La URL cambia con la sección (`#proyectos`) para poder compartir enlaces.
- El contenido de cada sección debe caber en la pantalla; si no cabe (por ejemplo, muchos proyectos), se resuelve con carrusel o pestañas dentro de la sección, no con scroll.

## 3. Secciones (en orden)

| # | Sección | Contenido | Objetivo |
|---|---------|-----------|----------|
| 1 | **Inicio (Hero)** | Logo AV, nombre, frase corta de qué hago, botón "Ver proyectos" y pista de "gira la rueda" | Primera impresión |
| 2 | **Sobre mí** | Foto, breve presentación, trayectoria (deportista profesional → desarrollador), valores | Generar confianza |
| 3 | **Servicios** | 4 tarjetas: gestión interna de clubes, estadísticas desde vídeo, comunicación con jugadores, agent skills | Qué ofrezco |
| 4 | **Proyectos** | Tarjetas de proyectos (imagen, descripción, tecnologías, enlace) | Demostrar con hechos |
| 5 | **Tecnologías** | Stack: Angular, FastAPI, PostgreSQL, Java/Spring Boot, Python | Credibilidad técnica |
| 6 | **Proceso de trabajo** | 4 pasos: reunión → propuesta → desarrollo → entrega y soporte | Reducir dudas del cliente |
| 7 | **Contacto** | Formulario (nombre, email, mensaje), email y redes sociales | Conseguir clientes |
| 8 | **Footer** (dentro de contacto) | Copyright, aviso legal, redes | Cierre |

## 4. Requisitos funcionales
- **RF1** Cambiar de sección con rueda, teclado, puntos laterales y swipe, con animación de salida/entrada y bloqueo durante la transición.
- **RF2** Header fijo con logo y menú que lleva a cada sección (sin taparse con la imagen de fondo).
- **RF3** Proyectos: cada tarjeta muestra imagen, descripción breve y tecnologías, y se abre solo mediante un **enlace externo** (sin página de detalle propia ni modal).
- **RF4** Formulario de contacto con validación (campos obligatorios, email válido) y mensaje de éxito/error.
- **RF5** Enlaces a redes sociales (LinkedIn, GitHub, Instagram…).
- **RF6** Idioma: español (opcional: inglés más adelante).
- **RF7** Modo claro/oscuro (opcional).

## 5. Requisitos no funcionales
- Responsive (móvil, tablet, escritorio).
- Carga rápida (imágenes optimizadas, carga diferida).
- Accesible: contraste, navegación por teclado, textos alternativos.
- SEO básico: títulos, meta descripción, Open Graph.
- Texto formal y humilde, sin sonar a presumir.

## 6. Fuera de alcance (por ahora)
Blog, panel de administración, login de usuarios, pasarela de pago, página de detalle de proyectos y sección de **testimonios** (se añadirá cuando haya clientes que los den).

## 7. Preguntas abiertas
- ¿El formulario envía por backend propio (FastAPI) o servicio externo?

## 8. Decisiones tomadas
- Proyectos: solo con enlace externo, sin página de detalle.
- Testimonios: se incorporarán más adelante, cuando haya clientes.
