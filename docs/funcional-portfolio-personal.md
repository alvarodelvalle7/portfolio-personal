# Funcional — Portfolio personal (cambio de sección con la rueda)

## 1. Objetivo
Web personal de **Alvaro del Valle** para presentarme como desarrollador de software (aplicaciones web y multiplataforma a medida) y mostrar mis proyectos. Es solo un portfolio: no tiene actividad comercial. La navegación principal es con la **rueda del ratón**: cada giro hace aparecer la siguiente sección, como en una web moderna de pantalla única.

## 2. Comportamiento de la navegación (sin scroll)
- La web es **una sola pantalla fija**: no hay barra de scroll ni página que se desplace.
- Solo se ve **una sección a la vez**, ocupando el 100% de la ventana.
- Al girar la rueda o usar el trackpad, la sección actual **crece y se desvanece mientras la siguiente aparece desde atrás** (~0,8 s). La transición sigue el ritmo del giro y se completa sola. Rueda hacia abajo = siguiente, hacia arriba = anterior.
- Un gesto cambia **solo una sección**: mientras dura la animación se ignoran más giros, para evitar saltos.
- Primera sección: la rueda hacia arriba no hace nada. Última: la rueda hacia abajo no hace nada.
- En Inicio hay un aviso con icono: «Gira la rueda para pasar de sección» (en táctil, «Desliza hacia arriba para pasar de sección»). No hay indicador lateral de puntos.
- Los elementos de cada sección aparecen escalonados al cargar la página.
- Teclado: flechas arriba/abajo y AvPág/RePág.
- Móvil/táctil: swipe vertical.
- Si el usuario tiene "reducir movimiento" activado, el cambio es instantáneo, sin animación.
- La URL cambia con la sección (`#proyectos`) para poder compartir enlaces.
- El contenido de cada sección debe caber en la pantalla. Cuando no cabe:
  - **Proyectos** y **Tecnologías** muestran sus fichas en una fila con **desplazamiento horizontal**: la rueda recorre la fila y, al llegar al final, pasa de sección. También se arrastra, se desliza con el dedo o se usan las flechas y los puntos.
  - **Contacto** se divide en dos pestañas en móvil y en tablets con poca altura.
  - En pantallas bajas se ocultan algunos textos secundarios.
- **Excepción:** en pantallas muy bajas (menos de 500 px de alto; menos de 540 px en móvil; menos de 580 px con ancho de tablet) la web pasa a ser una página normal con scroll.

## 3. Secciones (en orden)

| # | Sección | Contenido | Objetivo |
|---|---------|-----------|----------|
| 1 | **Inicio (Hero)** | Nombre, «Desarrollador de software», frase corta de lo que hago, botón "Ver proyectos", redes sociales, foto de perfil y aviso de la rueda | Primera impresión |
| 2 | **Sobre mí** | Presentación (jugador profesional de balonmano en Liga ASOBAL y División de Honor Plata, internacional júnior con España, grado superior DAM) y trayectoria: deportista profesional → grado superior DAM → desarrollador en Zebra Ventures | Generar confianza |
| 3 | **Proyectos** | Fichas en este orden: EPLAY, Bote, Prueba técnica Zebra, Landing page de Seke y Portfolio de Pablo del Rincón (imagen, descripción, logos de tecnologías y enlace) | Demostrar con hechos |
| 4 | **Tecnologías** | Fichas: Angular, Python / FastAPI, Java / Spring Boot, Kotlin Multiplatform, PostgreSQL, Docker y Claude | Credibilidad técnica |
| 5 | **Contacto** | Formulario (nombre, email, mensaje) y email público | Que puedan escribirme |
| — | **Footer** (dentro de Contacto) | Copyright, privacidad y redes sociales | Cierre |

## 4. Requisitos funcionales
- **RF1** Cambiar de sección con rueda o trackpad, teclado, menú y swipe, con transición y bloqueo mientras dura.
- **RF2** Header fijo con el logo AV a la izquierda y, a la derecha, el menú, el selector de idioma y el botón de modo claro/oscuro. En móvil y tablet el menú es desplegable, con el mismo fondo que el header.
- **RF3** Proyectos: cada ficha muestra imagen, descripción breve y logos de tecnologías, y se abre solo mediante un **enlace externo** (sin página de detalle propia ni modal). Los proyectos sin enlace se marcan «En desarrollo».
- **RF4** Formulario de contacto con validación (campos obligatorios, email válido, mensaje de al menos 10 caracteres), protección básica contra spam y mensaje de éxito/error. Los mensajes llegan por correo a través de Formspree.
- **RF5** Enlaces a LinkedIn, GitHub e Instagram, en Inicio y en el footer.
- **RF6** Idiomas: español (por defecto) e inglés (`/en/`), con un selector de banderas que mantiene la sección en la que estás.
- **RF7** Modo oscuro (por defecto) y claro; la preferencia se guarda en el navegador.
- **RF8** Página de privacidad en los dos idiomas, enlazada desde el footer.

## 5. Requisitos no funcionales
- Responsive (móvil, tablet, escritorio).
- Carga rápida (imágenes optimizadas, carga diferida y esqueleto de carga mientras llegan).
- Accesible: contraste, navegación por teclado, textos alternativos.
- SEO básico: títulos, meta descripción, Open Graph.
- Sin cookies.
- Texto formal y humilde, sin sonar a presumir.
- Sitio estático hecho con Astro, sin backend propio, publicado en GitHub Pages: cada cambio en `main` se despliega solo.

## 6. Fuera de alcance (por ahora)
Blog, panel de administración, login de usuarios, pasarela de pago, página de detalle de proyectos y sección de **testimonios** (se añadirá cuando haya clientes que los den).

## 7. Pendiente
- Capturas reales de **EPLAY** y **Bote**: de momento llevan una portada con nombre e icono.

## 8. Decisiones tomadas
- Proyectos: solo con enlace externo, sin página de detalle.
- Formulario: servicio externo (Formspree), no un backend propio.
- Email público: uno dedicado a la web (`avn.dev.zgz@gmail.com`).
- Al ser solo portfolio, no lleva NIF, domicilio ni aviso legal; sí una página de privacidad.
- Se han quitado las secciones de Servicios y Proceso de trabajo, y el apartado de valores de Sobre mí.
- Estilo: futurista, tipografía Orbitron y logo AV.
- Testimonios: se incorporarán más adelante, cuando haya clientes.
