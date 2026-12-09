# AIN Awards 2026 — FB-віжуал «Хто рухає український DefTech уперед?»

- `AIN-Awards-DefTech-1080.png` — готовий віжуал 1080×1080 для FB; `AIN-Awards-DefTech-2000.png` — той самий у 2000×2000.
- `figma-plugin/` — плагін для Figma Desktop. Він створює фрейм 1080×1080: фон картинкою (люди, партнери, плашка, лого AIN, світловий промінь) і заголовок окремим текстовим шаром, який можна редагувати.

## Запуск плагіна
1. Figma Desktop → Plugins → Development → Import plugin from manifest… → `figma-plugin/manifest.json`.
2. Plugins → Development → AIN Awards 2026 — FB DefTech.

Шрифт заголовка — Inter Regular 65/71.5. Якщо дизайнерка використовувала інший шрифт, впишіть його першим у `FONTS` у `code.src.js` і запустіть `python3 build.py`.
Фон зроблено з макета дизайнерки (2000×2000): старий заголовок прибрано, фон під ним домальовано з країв літер і згладжено вздовж променя.
