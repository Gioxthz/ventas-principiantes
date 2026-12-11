# Ventas para principiantes · skill para Claude

Skill de [Claude Code](https://claude.com/claude-code) para vender ropa desde cero en **Facebook Marketplace, grupos de Facebook, Instagram y TikTok**, con un plan de 30 días "orgánico primero": publicar mucho → vender → pedir o surtir → entregar → reinvertir.

Hace cuatro trabajos, en español:
1. **Plan del día** ("¿qué me toca hoy?") según la fase del plan de 30 días.
2. **Publicaciones** listas para copiar: título, precio con fórmula, descripción, etiquetas y fotos distintas por cuenta.
3. **Respuestas a clientes** por Messenger o WhatsApp con un guion de 4 pasos.
4. **Videos de venta** (empacando pedidos, día de entregas, serie "Día N") con FFmpeg WASM, Whisper y subtítulos palabra por palabra.

## Instalar
1. Copia esta carpeta a `%USERPROFILE%\.claude\skills\ventas-principiantes\` (en Mac/Linux: `~/.claude/skills/ventas-principiantes/`).
2. Copia `plantillas/Estado de la tienda.md` a tu carpeta de trabajo y llénalo con tu tienda, cuentas, catálogo y política de entrega.
3. Crea una carpeta privada **solo en tu PC** (no en la nube) para contraseñas, teléfonos, proveedores y contactos.
4. Opcional, para editar videos en Windows: ejecuta `scripts/editor/instalar.ps1` (no necesita administrador).
5. Abre Claude Code y escribe "¿qué me toca hoy?".

## Contenido
| Carpeta | Qué hay |
|---|---|
| `SKILL.md` | Instrucciones principales |
| `references/` | Cuentas y Chrome, herramientas de edición, método de venta, plan de 30 días, contenido |
| `scripts/editor/` | Editor de video: FFmpeg WASM, Whisper, subtítulos ASS y plantilla de video con fotos |
| `scripts/captura-videos/` | Captura de videos de referencia desde el navegador |
| `plantillas/` | Plantilla del archivo de estado de tu tienda |
| `evals/` | Casos de prueba de la skill |

## Reglas importantes
- Claude **no escribe contraseñas** ni inicia sesión por ti.
- Publicar, mandar mensajes o borrar siempre espera tu "sí".
- Los datos personales y de clientes nunca se suben a la nube ni salen en videos.
- Respeta las reglas de cada plataforma: el método se adapta a los límites, no los rompe.

El método de venta está destilado de videos públicos de creadores que venden en Marketplace; los resultados dependen de cada negocio.
