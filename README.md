# Paraplu

Lluvia minuto a minuto para Países Bajos, contada en viñetas. Web app personal pensada para el iPhone.

## Cómo funciona

- **Próximas 2 horas:** nowcast de radar de KNMI (cada 5 minutos, rejilla de 1 km), consultado por el WMS anónimo de la KNMI Data Platform. No hace falta clave.
- **Hasta 24 horas:** modelo KNMI HARMONIE a través de Open-Meteo.
- **En España** (y en cualquier sitio fuera de la zona del radar de KNMI) no hay nowcast de radar abierto, así que todo viene del mejor modelo de Open-Meteo para la zona, hora a hora. El fondo cambia según el país: canal de Amsterdam en Países Bajos, pueblo blanco con molinos de La Mancha y cigüeña en España.
- **Nieve:** el modelo indica qué parte de la precipitación cae como nieve. Cuando nieva, la lluvia se congela: gotas de hielo con copos en el gráfico, copos cayendo de la nube y la nube dice nevisca, nieve, nevada fuerte o aguanieve. El radar no distingue el tipo, así que lo toma del modelo.
- La nube cambia de humor según el pronóstico: contenta si no llueve, preocupada si viene lluvia en las próximas 3 horas y gruñona cuando llueve. En su bocadillo te dice cuándo empieza, cuánto dura o cuándo para.
- Abajo, la lluvia cuelga de la línea del tiempo como gotas de tinta: cuanto más larga, más fuerte. Desliza el dedo por el gráfico para ver la hora y los mm/h.
- Pestañas de 4 h, 24 h, 48 h y 72 h con la lluvia hora a hora, y vistas de 7 y 15 días con una gota por día (mm totales, horas de lluvia y probabilidad cuando el modelo la da). Más allá de 2,5 días, Open-Meteo completa KNMI HARMONIE con ECMWF. En Ajustes eliges qué cuenta como lluvia, cuenta atrás u hora, lugares guardados y una simulación de chaparrón para enseñarla.
- Tu posición se redondea a unos 1 km antes de consultar. Ajustes y lugares se guardan solo en el teléfono.

Si el radar no responde (el acceso anónimo de KNMI tiene un cupo compartido por hora), Paraplu sigue con el modelo y lo indica abajo en rojo. Para tener cupo propio, pide gratis una clave WMS en [developer.dataplatform.knmi.nl](https://developer.dataplatform.knmi.nl/apis) y pégala en Ajustes.

## Archivos

- `index.html`: la app completa.
- `fonts/`: Comic Neue y Bangers (SIL Open Font License).
- `img/`: iconos.
- `sw.js` y `manifest.webmanifest`: lo necesario para instalarla y abrirla sin conexión.

## Datos y licencias

Radar y modelo: KNMI, CC BY 4.0. Open-Meteo, CC BY 4.0. Nombres de lugar: © OpenStreetMap (Nominatim) y Open-Meteo Geocoding. El código de Paraplu se publica con licencia MIT (ver `LICENSE`); las tipografías mantienen la suya, recogida en `THIRD_PARTY_NOTICES.md`.
