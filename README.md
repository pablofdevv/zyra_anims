# zyra_anims

Recurso para FiveM (GTA V, roleplay) que ofrece un menú NUI autónomo con catálogo de animaciones, emotes con props, bailes, sincronizados, animales, expresiones, estilos de caminar y escenarios.

Versión: 2.0.0 · Autor declarado en el manifest: Zyra · Plataforma: `fx_version 'cerulean'`, `game 'gta5'`, `lua54 'yes'`.

## Características

- Menú de animaciones con interfaz NUI (Vue 2), búsqueda y favoritos.
- Catálogos de emotes, emotes con props, bailes, consumibles, animales, expresiones, escenarios y estilos de caminar (`data/animations/*.lua`).
- Emotes sincronizados entre dos jugadores (solicitud, aceptación, rechazo y cancelación), con comprobación de distancia en el servidor.
- Efectos de partículas (PTFX) asociados a emotes, con sincronización por State Bags.
- Posicionamiento de props antes de ejecutar un emote (modo colocación), opcional según configuración.
- Bloqueo de controles y de armas/apuntado durante la animación, configurable.
- Compatibilidad con los nombres de eventos y exports de `scully_emotemenu` y `emotemenu` (`provide` en el manifest).
- Compatibilidad opcional con QBCore y QBox para bloquear animaciones durante muerte, reducción de vida (last stand) o esposado.
- Exports para integrar otros recursos (registrar emotes, reproducir, cancelar, expresiones, caminar).

## Tecnologías y dependencias

Dependencias declaradas en `fxmanifest.lua`:

- `ox_lib` (obligatoria). Se carga con `@ox_lib/init.lua` y se usa para keybinds, notificaciones, control de inputs y carga de animaciones y modelos.
- `/server:5848` y `/onesync` (restricciones de versión del servidor y de OneSync, declaradas en `dependencies`).

Dependencias opcionales detectadas en el código:

- `qb-core` o `qbx_core`: detectadas en tiempo de ejecución en `compat/qbcore.lua`. Si ninguno está iniciado, esa parte no se carga.
- `zyra_hud`, `zyra_notify`, `zyra_ems`: se comprueban con `GetResourceState` en `client/main.lua`. Si no están iniciados, se usan alternativas internas.

Tecnologías del menú NUI (`html/`):

- Vue 2.6.11 (jsDelivr), Iconify 2.1.0 (code.iconify.design), Font Awesome 7.0.1 y animate.css 4.1.1 (cdnjs). Estos recursos se cargan desde Internet en el cliente; sin conexión, el menú carece de iconos y de algunas animaciones.

## Requisitos previos

- Servidor FiveM compatible con `cerulean` y OneSync.
- `ox_lib` instalado y arrancado antes que este recurso.
- Framework QBCore o QBox si se quiere la integración de estados (muerte, esposado, last stand).

## Instalación

1. Copiar la carpeta `zyra_anims` dentro de la carpeta de recursos del servidor.
2. Asegurar que `ox_lib` está instalado.
3. Añadir a `server.cfg` (después de `ox_lib`):

```
ensure ox_lib
ensure zyra_anims
```

4. Reiniciar el servidor.

Base de datos: el código no contiene consultas SQL ni llamadas a `oxmysql` o `MySQL` (comprobado con búsqueda en el código). No requiere importar ningún archivo `.sql`.

Streaming: el recurso incluye `stream/` con 304 archivos de assets (ver "Estructura"). Los 17 archivos `.ytyp` están registrados en el manifest mediante `data_file 'DLC_ITYP_REQUEST'`.

## Configuración

Fichero principal: `config.lua`. Permite definir:

- Idioma (`Language`, actualmente `'es'`, con `locales/es.lua`).
- Teclas (`MenuKeybind`, `CancelEmoteKey`, `HandsUpKey`, `CrossArmsKey`, `StanceKey`, `PointKey`, `PtfxKeybind`, `RagdollKeybind`). Un valor vacío desactiva la tecla.
- Comandos (`MenuOpenCommands`, `EmotePlayCommands`, `WalkSetCommands`).
- Bloqueos (`EnableWeaponBlock`, `EnableAimShootBlock`) y uso en vehículos (`AllowedInVehicles`).
- Cooldown entre emotes (`EmoteCooldown`).
- Categorías activas: NSFW (`EnableNSFWEmotes`, admite `true`, `false` o `'limited'`), gang, movimiento social, consumibles, sincronizados y animales.
- Posiciones de menú y notificaciones (`MenuPosition`, `NotificationPosition`, `HelpAlertPosition`) y `disableControls`.

Emotes personalizados del servidor: `custom_emotes.lua`, con tablas vacías por categoría.

No hay valores secretos ni variables de entorno en el código, por lo que no se ha creado `config.example`.

## Uso

Comandos definidos por defecto en `config.lua` (cambiables):

- `/em`, `/emotemenu`, `/anims`: abre o cierra el menú. Tecla por defecto: `F3` (`MenuKeybind`).
- `/e <nombre>` (también `/emote`, `/a`): reproduce un emote por su `Command`, por ejemplo `/e adjust`. `/e c` cancela la animación.
- `/w <nombre>` (también `/walk`): establece un estilo de caminar, por ejemplo `/w alien`.
- `/suelo`: alterna el estado de ragdoll (tirarse al suelo). Comando fijo, no configurable.

Teclas registradas con `lib.addKeybind` en `client/main.lua` (valores por defecto de `config.lua`):

- `X`: cancelar emote y levantar las manos (ambas están en `x`; ver "Estado").
- `G`: cruzar brazos y efecto PTFX (ambas están en `g`; ver "Estado").
- `LCONTROL`: agacharse (stance).
- `B`: señalar.

Eventos de red relevantes:

- Cliente: `emotemenu:play`, `emotemenu:playByCommand`, `emotemenu:cancelEmote`, `emotemenu:toggleMenu`, `emotemenu:setWalk`, `emotemenu:setExpression` y equivalentes; `animations:client:PlayEmote`, `animations:client:EmoteMenu`, `animations:client:Walk` (compatibilidad QBCore).
- Servidor: `emotemenu:requestSynchronizedEmote`, `emotemenu:synchronizedEmoteResponse`, `emotemenu:synchronizedEmoteRejected`, `emotemenu:cancelSynchronizedEmote`, `emotemenu:syncPtfx`.

Exports del cliente (20): `toggleMenu`, `closeMenu`, `playEmote`, `playEmoteByCommand`, `playRegisteredEmote`, `registerEmote`, `cancelEmote`, `isInEmote`, `getLastEmote`, `setExpression`, `resetExpression`, `getCurrentExpression`, `setWalk`, `resetWalk`, `getCurrentWalk`, `setLimitation`, `isLimited`, `customNotifyFn`, `getAllAnims`, `getEmoteByCommand`.

## Estructura

```
zyra_anims/
  fxmanifest.lua        Manifest del recurso
  config.lua            Configuración (teclas, comandos, bloqueos, categorías)
  custom_emotes.lua     Emotes personalizados por categoría
  anims.json            Catálogo en JSON (no lo carga ningún script; ver "Estado")
  client/main.lua       Lógica del cliente: menú, emotes, props, PTFX, keybinds, comandos
  server/main.lua       Sincronización de emotes y PTFX entre jugadores
  compat/qbcore.lua     Integración opcional con QBCore / QBox
  data/animations/      Catálogos por categoría (11 archivos)
  data/ped_types.lua    Modelos de ped permitidos por tipo de emote
  locales/es.lua        Textos en español
  html/                 Interfaz NUI (index.html, css/style.css, js/script.js, fonts/, img/)
  stream/               Assets de streaming: 194 .ycd, 85 .ydr, 5 .ytd, 3 .ymf, 17 .ytyp
```

## Estado

Verificado por lectura del código (no ejecutado):

- Las 17 entradas `data_file` del manifest tienen su `.ytyp` en `stream/`. Todos los patrones de `files` tienen coincidencias.
- No hay referencias a `scully_emotemenu` como dependencia; solo se declara `provide` para compatibilidad de nombres.
- Todas las claves de texto usadas en `client/main.lua` (19) están definidas en `locales/es.lua`.
- No se han encontrado secretos, webhooks, IPs, identificadores de licencia ni rutas locales en el código.

Pendiente de revisar:

- Teclas duplicadas por defecto: `CancelEmoteKey` y `HandsUpKey` usan `x`; `CrossArmsKey` y `PtfxKeybind` usan `g`. Se registran ambas, así que el comportamiento depende del orden de registro. Conviene cambiar una de cada par.
- `RagdollKeybind` (`z`) no tiene efecto: el bloque de registro en `client/main.lua` está comentado. El ragdoll solo funciona con `/suelo`.
- `anims.json` (824 entradas) está en `files` del manifest, pero ningún script lo lee. Además, referencia 52 diccionarios `custom@...`; 48 de ellos no tienen `.ycd` en `stream/`. Si el archivo no se usa, conviene retirarlo del manifest y del repositorio.
- `config.lua`: `disableControls` contiene los valores 24 y 25 repetidos (sin impacto funcional).
- `compat/qbcore.lua` (líneas 14 a 17): si solo `qbx_core` está iniciado, `exports['qb-core']` puede devolver un proxy sin `GetCoreObject`. No se ha comprobado.
- `client/main.lua` contiene código desactivado mediante comentarios (por ejemplo el keybind de ragdoll y los comandos `cargar` y `brazos`). Pendiente de limpieza.
- Los diccionarios de animación base del juego (418 referencias en `anims.json`) no están en `stream/`; se asume que vienen del juego base.
- Instalación, streaming y comportamiento en servidor: no probado. No es posible ejecutar FiveM en este entorno.

Pendiente: origen y licencia de los assets de `stream/`. Los prefijos de los nombres (por ejemplo `bzzz_`, `scully_`, `natty_`, `pprp_`, `ultra_`) sugieren packs de terceros, pero ni el manifest ni el código declaran su origen. Tampoco se declara la licencia de las fuentes `html/fonts/` (Evogria).

Pendiente: licencia del proyecto. No se ha definido por el titular.

## Créditos y avisos de terceros

No hay créditos ni avisos de terceros citados en el código ni en el manifest, salvo las bibliotecas y CDN listados en "Tecnologías y dependencias".

## Licencia

La licencia de este recurso no está definida por su titular. Hasta que se defina, el código no se puede considerar bajo ninguna licencia abierta.
