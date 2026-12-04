# Персональный сайт — A. M. Pupasov-Maksimov

Статический сайт для GitHub Pages (HTML + CSS + немного JS, без сборки).

## Файлы
- `index.html` — главная: о себе, направления, избранные статьи, CV, контакты
- `publications.html` — все публикации с фильтром по темам
- `teaching.html` — учебный раздел
- `publications.js` — **список статей** (новая статья = новый блок в массиве; `selected: true` — показать на главной)
- `style.css` — оформление
- `pt/` — португальская версия (`index.html`, `publicacoes.html`, `ensino.html`); список статей общий

Всё, что подсвечено **жёлтым** (класс `todo`), — заглушки: замените текст и удалите `class="todo"`.

## Публикация
1. Создайте репозиторий `<ваш-логин>.github.io`.
2. Загрузите эти файлы в корень (Add file → Upload files).
3. Settings → Pages → Source: *Deploy from a branch*, ветка `main`, папка `/ (root)`.
4. Через 1–2 минуты сайт откроется по адресу `https://<ваш-логин>.github.io`.

Фото: положите `photo.jpg` рядом с `index.html` и замените блок `<div class="avatar">AP</div>`
на `<img class="avatar" src="photo.jpg" alt="...">`. CV: положите `cv.pdf`.
