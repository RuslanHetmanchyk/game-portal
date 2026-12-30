# PLAYROOM Game Portal

Статическая игровая витрина на HTML, CSS и Vanilla JavaScript. Игры открываются в отдельном iframe. Unity WebGL сборки хранятся в каталогах games/<id>/.

## Локальный запуск

Из корня проекта запустите

```sh
node server.js
```

Откройте http://localhost:8000. Для проверки выберите игру, переключите экраны презентации, нажмите Play и вернитесь в каталог. Полноэкранный режим доступен в поддерживающих его браузерах.

## Конфигурация

В games.js находится массив игр. Для новой игры задайте id, name, category, description, image, imageAlt, url и display. Пути указываются относительно корня портала. display содержит referenceWidth, referenceHeight, необязательные maxWidth и maxHeight. Параметр fitMode сохраняет существующее значение contain.

Дополнительные поля overview содержат image, description и buttonLabel. В gameplay можно указать description, mechanics, images (массив объектов с src и alt) и video. В technical доступны engine, language, technologies, architecture, features, github и links (массив объектов с label и url).

Разместите файлы Unity WebGL в отдельном каталоге games/<id>/ и укажите в url путь к стартовой странице. Не открывайте Unity через file://.

Данные About Me редактируются в profile.js. После изменений запустите node about.js для обновления статической страницы. GitHub Actions делает это автоматически. В нём находятся представление, контакты, достижения, опыт, навыки и ссылки на open-source библиотеки. PDF резюме хранится в assets/Ruslan-Hetmanchyk-CV.pdf.

## GitHub Pages

В Settings → Pages выберите GitHub Actions как источник публикации. Workflow .github/workflows/pages.yml публикует статические файлы при push в main или master. Публикацию также можно запустить вручную во вкладке Actions.

Если добавляете новые файлы верхнего уровня, включите их в шаг Prepare static site. Относительные пути работают и в корне домена, и в подпапке репозитория.
