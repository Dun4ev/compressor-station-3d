# Compressor Station 3D · КС-01

[English lesson](https://dun4ev.github.io/compressor-station-3d/?lang=en) · [Урок на русском](https://dun4ev.github.io/compressor-station-3d/?lang=ru) · [Cutaway / Разрез](https://dun4ev.github.io/compressor-station-3d/?lang=ru&step=4)

Follow gas through an electric motor driven compressor station. Six camera views cover filtration, the drive, a four-stage centrifugal compressor, air cooling and the gas path. In the cutaway, follow the moving arrows and use the speed control. Three questions check understanding. Drag to orbit and scroll or pinch to zoom. Switch languages at any point.

Учебная 3D-модель показывает, зачем газ очищают, сжимают и охлаждают. На шаге 4 проследите путь газа от центра колеса к краю и через возвратный канал на следующую ступень. Остановите движение или замедлите его. В конце урока три вопроса с пояснениями.

This original teaching model uses simplified geometry, flow paths and speeds. It is not a fluid dynamics simulation or a design or operating guide. Модель иллюстративная. Обозначения условные. Давление, температура и скорости газа не рассчитываются.

## Run locally / Локальный запуск

Open index.html directly in a modern browser with WebGL 2 and DecompressionStream. The scene works offline. Only the optional reference links require internet access.

Для просмотра без сети откройте index.html в Chrome. Чтобы пересобрать страницу после правок, запустите из папки проекта следующие команды с установленным Node.js.

```sh
npm install
npm run build
```

The build writes Station.html. Copy it to index.html for GitHub Pages. Set lang to ru or en and step to 1 through 6 in the query string to link to a particular view.

- ks.glb contains static meshes exported from Blender. Keep the Shell, Plate, Rotor and Fan0 through Fan2 groups and their axes when replacing meshes.
- ks.js manages rendering, lighting, camera movement, animation and plant-wide flow. lines.json uses Blender coordinates in meters with Z up.
- stage-flow.js creates the simplified gas path inside the compressor in Three.js coordinates with Y up.
- lesson.js contains both translations and quiz content. tutorial.js manages the lesson, language and quiz state. ksui contains the markup and styles.
- build.mjs embeds the model, Three.js, UI and Three.js license in the offline page.

## Further reading / Материалы

[TC Energy · Natural gas compressor stations](https://www.tcenergy.com/siteassets/pdfs/discover-energy/tce-natural-gas-compressor-stations.pdf#page=2) · [Compressed Air and Gas Institute · Centrifugal compressors](https://www.cagi.org/assets/documents/pdfs/handbook/CAGI_ElectHB_ch7.pdf#page=176)

## Drive options and sections / Варианты привода и разрезы

[Gas turbine](https://dun4ev.com/compressor-station-3d/?lang=en&drive=gas&step=3) · [Газовая турбина](https://dun4ev.com/compressor-station-3d/?lang=ru&drive=gas&step=3) · [Фильтры](https://dun4ev.com/compressor-station-3d/?lang=ru&step=2)

Choose a drive above the scene. Filters and the gas turbine open in section. Use Show casing for the exterior. Compressor shows the separate pipeline machine. The single-shaft turbine is illustrative. Its combustion products leave through the exhaust, separate from the pipeline gas. Sound starts muted. sound.js synthesizes the machinery locally using Web Audio. No external audio service or recording is required.

Выберите привод над сценой. В разделах «Очистка» и «Привод» для газовой турбины можно открыть и закрыть корпус. Вкладка «Компрессор» показывает отдельный нагнетатель магистрального газа. Условные траектории и индикацию горения задает process.js, пояснения на двух языках находятся в variants.js. Звук синтезируется в браузере, при открытии отключен.

[US Department of Energy · Gas turbine components](https://www.energy.gov/hgeo/how-gas-turbine-power-plants-work)
