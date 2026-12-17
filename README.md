# MG ZS Hybrid Spain

Web independiente para compartir experiencias y recursos de propietarios del MG ZS Hybrid+ en España.

## Desarrollo local

```sh
npm install
npm run dev
```

Crear la web estática:

```sh
npm run build
npm run preview
```

## Publicación en GitHub Pages

La configuración apunta al sitio de proyecto `https://margendesigndigital.github.io/mg-zs-hybrid-spain/`. El workflow de `.github/workflows/deploy.yml` compila y publica al hacer push a `main`.

En la configuración del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions**. La publicación no se activa hasta que el workflow se ejecute en GitHub.

## Gestión de artículos

Los artículos se mantienen como archivos Markdown en `src/content/articulos/`. Cada archivo tiene metadatos de publicación, categoría, nivel de verificación, fuente, fecha de actualización, información pendiente y fotografías.

Solo los artículos cuyo campo `status` sea `publicado` se muestran en la web. El administrador debe revisar y publicar cada archivo manualmente; no hay cuentas de usuario, publicación automática ni recepción pública de artículos.

Valores admitidos:

- Estado: `publicado`, `pendiente-revision`, `pendiente-confirmar`, `comparativa-incompleta`, `fotografias-pendientes`, `necesita-actualizacion`.
- Verificación: `confirmado`, `varias-experiencias`, `por-confirmar`, `experiencia-personal`.
- Categoría: `guias`, `averias`, `experiencias`, `versiones`, `documentacion`.

No añadir datos personales de quienes aportan experiencias a los artículos públicos.

## Integraciones de revisiones

La página `/revisiones` integra las dos vistas originales de Looker Studio (híbrido y gasolina) y el Google Form actual, además de enlaces alternativos para abrirlos directamente. No modificar identificadores, fuentes ni conexiones de Google Forms, Sheets o Looker Studio sin autorización del administrador.

El número de respuestas no se muestra porque no se ha podido obtener de forma fiable. Aunque el formulario conserva la etiqueta “presupuesto”, el administrador confirma que las aportaciones corresponden a revisiones ya pagadas. La página lo aclara como una confirmación editorial, no como una validación independiente de cada factura.

## Estado de la migración

Se han recuperado y publicado 14 artículos Markdown de las páginas de ayuda, enlaces y accesorios, y las imágenes públicas asociadas se han copiado a `public/images/original/`. Cada artículo conserva su nivel de verificación y muestra al lector la información pendiente de confirmar. El checklist se presenta como una sección interna de `/revisiones`: el PDF local de tres páginas de la versión actual y una imagen de la versión anterior.

La auditoría inicial y el inventario de las integraciones están en [`AUDITORIA.md`](./AUDITORIA.md). No se ha accedido ni se ha cambiado la hoja de cálculo de Google.
