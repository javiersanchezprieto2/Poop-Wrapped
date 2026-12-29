# Poop-Wrapped

El Trono: web móvil para apuntar cada visita al baño en una hoja de Google Sheets.

## Puesta en marcha

1. Abre tu hoja de Google Sheets → **Extensiones → Apps Script**.
2. Borra lo que haya, pega el contenido de [`apps-script.gs`](apps-script.gs) y cambia `CLAVE` por una palabra secreta.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: *Yo*. Acceso: *Cualquier usuario*. Autoriza los permisos.
4. Copia la URL que acaba en `/exec`.
5. Abre la web en Safari, toca ⚙️, pega la URL y la clave, y pulsa **Conectar**.
6. En Safari: **Compartir → Añadir a pantalla de inicio**.

La URL y la clave se guardan solo en tu móvil. El código no contiene datos de la hoja.
