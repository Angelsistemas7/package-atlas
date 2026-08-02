# PackageAtlas

Tercer módulo de [DevAtlas](https://github.com/Angelsistemas7/devatlas): catálogo curado de incidentes reales de paquetes — deprecaciones, fin de soporte (EOL) y modo mantenimiento — con el reemplazo recomendado por la fuente oficial y por qué el paquete sigue vivo en tu proyecto aunque ya no debería.

## Estado actual (honesto)

8 paquetes documentados, curados a mano, verificados directamente contra el registro de npm (`npm view <paquete> deprecated`) y documentación oficial de cada proyecto. Ningún mensaje de deprecación es parafraseado como si fuera literal — `statusMessage` es el texto exacto publicado por el mantenedor o el registro; la explicación de causa/migración sí está escrita por nosotros, basada en esa fuente.

Sin automatización todavía: no hay job que monitoree el registro de npm en busca de deprecaciones nuevas (mismo patrón que Error Atlas y VulnAtlas — contenido curado a mano primero).

## Por qué existe

`npm audit` te dice si un paquete tiene una vulnerabilidad conocida. Nada te avisa con la misma claridad cuando un paquete está deprecado, en modo mantenimiento, o cuando el runtime del que depende llegó a su fin de soporte — esas señales quedan enterradas en un campo `deprecated` del registro que casi nadie lee, o en un aviso dentro de la documentación oficial del proyecto que uno nunca vuelve a visitar después de instalarlo.

## Formato — `AtlasEntry` extendido

Implementa el esquema compartido de [`AtlasEntry`](https://github.com/Angelsistemas7/devatlas/blob/main/SPEC.md), con campos propios: `packageName`, `ecosystem`, `status` (`deprecated` / `maintenance` / `eol`), `statusMessage` (texto literal de la fuente) y `replacement` (alternativas recomendadas por la fuente oficial, o `null` si no hay una única). Ver [`src/lib/types.ts`](src/lib/types.ts).

## Principios (heredados de DevAtlas)

1. `statusMessage` es siempre el texto literal publicado por la fuente — nunca un resumen nuestro presentado como cita.
2. `replacement` solo lista alternativas que la fuente oficial del paquete deprecado recomienda explícitamente, nunca una opinión nuestra sin respaldo.
3. Contenido curado a mano primero — automatización después de validar formato y calidad.

## Correr localmente

```bash
npm install
npm run dev
```

## Roadmap

- Job periódico que corra `npm view <paquete> deprecated` sobre una lista de paquetes populares y proponga entradas nuevas vía PR — nunca automerge.
- Ampliar a breaking changes de versiones mayores de frameworks (no solo deprecaciones de paquetes completos).
- Servidor MCP compartido con Error Atlas y VulnAtlas.

## Licencia

MIT
