# Cambios

## 1.1.1
- Se recupera el equilibrio visual de la 1.0 (secciones claras y oscuras, ilustraciones y diagramas) con la paleta `#0C303B`, `#08232B`, `#204650`, `#F07835`, `#EBE6D8` y `#F8F7F2`, definida en `src/styles/base.css`.
- Desaparecen los fondos negros, los resplandores y los degradados marrones. Los artículos del blog vuelven a fondo crema.
- Foco de teclado oscuro sobre fondos claros y naranja.
- Favicon, icono de Apple e imagen para compartir rehechos.
- Textos, distribución, animaciones y funciones: los de la 1.1.

## 1.1.0

### Identidad
- Nuevo cargo (Director de Proyectos Tecnológicos), lema y descripción en portada, terminal, firma de los artículos, SEO, Open Graph, Schema.org, `llms.txt` y README.
- Especialidades agrupadas en cuatro pilares; la comparación entre chat y agente pasa a ir después.
- Biografía y contacto ya no se limitan a la inteligencia artificial.

### Diseño «Dark Tech Cinematic»
- Paleta oscura con naranja `#FF7029`, definida en variables en `src/styles/base.css`. Desaparecen los fondos crema.
- Ilustraciones, diagramas, blog, terminal y 404 adaptados, con los mismos tamaños y animaciones.
- AI Lab como paneles de centro de control; luz ambiental y resplandor al pasar por las tarjetas.
- Nuevos favicon, icono de Apple e imagen para compartir.

### Correcciones
- La fecha y el tiempo de lectura del blog quedaban invisibles: una regla de los pulsos (`.dato`) les aplicaba `opacity:0`.

No cambian las rutas, los enlaces, el Markdown, el RSS ni las dependencias.
