# Invitación 22 Colo

Todo es gratis: Google Sheets guarda las confirmaciones y GitHub Pages aloja la página.

## 1. Conectar la planilla (5 min)

1. Creá una Google Sheet nueva (por ejemplo "Confirmaciones 22 Colo").
2. En la planilla: **Extensiones → Apps Script**. Borrá lo que haya y pegá el contenido de `apps-script.gs`. Guardá.
3. **Implementar → Nueva implementación**. En el engranaje elegí **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Autorizá los permisos (Google avisa "app no verificada": Configuración avanzada → Ir al proyecto).
5. Copiá la URL que termina en `/exec`. Si la abrís en el navegador tiene que decir "Funciona ✔".
6. Pegala en `index.html`:

```bash
URL='https://script.google.com/macros/s/XXXXXXXX/exec'
sed -i "s|const SHEET_URL = '';|const SHEET_URL = '$URL';|" index.html
# en macOS: sed -i '' "s|const SHEET_URL = '';|const SHEET_URL = '$URL';|" index.html
```

Cada confirmación aparece como una fila nueva en la pestaña "Confirmaciones" (fecha, nombre, si viene y mensaje). Desde la planilla podés hacer **Archivo → Descargar → Excel** cuando quieras.

## 2. Publicar en GitHub Pages

```bash
cd invitacion-22-colo
git init -b main && git add . && git commit -m "Invitación 22 Colo"
gh repo create invitacion-22-colo --public --source=. --push
gh api -X POST "repos/$(gh api user -q .login)/invitacion-22-colo/pages" \
  -f "source[branch]=main" -f "source[path]=/"
```

En 1 o 2 minutos queda en `https://TU-USUARIO.github.io/invitacion-22-colo/`.

## 3. Vista previa linda en WhatsApp

WhatsApp necesita la URL completa de la imagen:

```bash
U=$(gh api user -q .login)
sed -i "s|content=\"img/og.jpg\"|content=\"https://$U.github.io/invitacion-22-colo/img/og.jpg\"|" index.html
git commit -am "og:image" && git push
```

## Probar antes de mandarla

- Confirmá vos mismo una vez y fijate que aparezca la fila en la planilla. Después borrala.
- Si cambiás el código del Apps Script, hacé **Implementar → Gestionar implementaciones → Editar → Nueva versión**, así la URL no cambia.

## Qué hace cada cosa

- Intro: mesa 3 → la ola se retira (mesa 2) → se retira más (mesa 1) → aparecen el título y las flores. Hay un botón "Saltar".
- Reposeras / dirección → Google Maps.
- Perla grande → Pinterest (dress code).
- Tabla de surf → formulario de confirmación.
- Los textos chicos "tocá…" son pistas para los invitados; se pueden borrar buscando `class="pista"` en `index.html`.
