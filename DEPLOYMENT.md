# Деплой cherini.tr в Coolify

Проект использует тот же способ деплоя, что и andriano-cherini: Next.js 15, Node 22, многоэтапный Dockerfile, standalone-сервер и отдельный health check. База данных, постоянное хранилище и секретные API-ключи не нужны.

## Настройки приложения

1. Создайте приложение из Git-репозитория `https://github.com/stassb129/cherini.tr.git`. Выберите ветку с файлами этого проекта.
2. Укажите **Build Pack: Dockerfile**.
3. **Base Directory:** `/`.
4. **Dockerfile Location:** `/Dockerfile`. Оставьте Build Stage пустым: запускается последний этап `runner`.
5. **Ports Exposes:** `3000`. Публичный проброс порта хоста не нужен — трафик направляет прокси Coolify.
6. **Domains:** `https://cherini.tr`. Для тестового приложения используйте его отдельный домен.
7. **Healthcheck:** HTTP, метод `GET`, путь `/api/health`, порт `3000`, ожидаемый код `200`.
8. Постоянные тома не требуются. Контейнер запускается без root, на `0.0.0.0:3000`.

Не задавайте отдельные Install / Build / Start commands: все команды содержит Dockerfile. Docker-образ сам включает health check каждые 30 секунд.

## Переменные сборки

В Coolify добавьте переменные и включите для них **Build Variable**. Они публичные, не секретные. После изменения нужен новый build / redeploy.

```dotenv
NEXT_PUBLIC_SITE_URL=https://cherini.tr
NEXT_PUBLIC_SITE_ENV=production
```

Необязательные переменные:

```dotenv
NEXT_PUBLIC_GOOGLE_VERIFICATION=
NEXT_PUBLIC_YANDEX_VERIFICATION=
```

`NEXT_PUBLIC_SITE_URL` используется для canonical URL, Open Graph, robots.txt и sitemap.xml. Указывайте HTTPS-домен без пути.

`NEXT_PUBLIC_SITE_ENV=production` разрешает индексацию. Для тестового домена задайте `staging`: robots.txt запретит обход, страница получит `noindex`, sitemap будет пустым. Если переменная не задана, индексация также закрыта.

`NODE_ENV=production`, `PORT=3000`, `HOSTNAME=0.0.0.0` уже установлены в Dockerfile. Не заменяйте `HOSTNAME` на доменное имя. Если изменяете внутренний `PORT`, измените Ports Exposes и порт health check в Coolify на то же значение.

## Перед первым деплоем

1. Закоммитьте и отправьте файлы проекта в выбранную Git-ветку. В репозиторий должны попасть `Dockerfile`, `.dockerignore`, `package.json`, `package-lock.json`, `next.config.mjs`, исходники и `public/`.
2. Направьте DNS-запись A домена `cherini.tr` на сервер Coolify. AAAA добавляйте только при настроенном IPv6 на сервере.
3. Убедитесь, что сервер доступен для HTTP/HTTPS, затем запустите Deploy. TLS обслуживает Coolify; внутри контейнера используется HTTP.
4. Сборщику нужен доступ к npm registry, Alpine packages и Google Fonts. Шрифты скачиваются во время `next build` и затем обслуживаются самим сайтом.

## Проверка после деплоя

- `https://cherini.tr/api/health` — код `200`, JSON `{"status":"ok"}`.
- `https://cherini.tr/` — лендинг, официальный логотип и фотографии загружаются; TR / EN / RU переключаются.
- `https://cherini.tr/robots.txt` — разрешён обход в production, sitemap указывает на `cherini.tr`.
- `https://cherini.tr/sitemap.xml` — один адрес `https://cherini.tr/`.
- В исходном HTML canonical указывает на `https://cherini.tr/`, в production отсутствует `noindex`.

Языки переключаются на одной странице и сохраняются в браузере. Отдельных `/en` и `/ru` URL нет; sitemap не перечисляет несуществующие языковые маршруты.

## Локальная проверка Docker

```sh
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://cherini.tr --build-arg NEXT_PUBLIC_SITE_ENV=production -t cherini-tr .
docker run --rm --name cherini-tr-check -p 3000:3000 cherini-tr
```

В другом терминале:

```sh
curl http://localhost:3000/api/health
curl http://localhost:3000/robots.txt
docker inspect --format '{{.State.Health.Status}}' cherini-tr-check
```

Ожидаемый статус контейнера — `healthy` после первого health check. Для остановки используйте Ctrl+C в терминале с `docker run`.

## Без Docker

Используйте Node 22:

```sh
npm ci
npm run build
npm start
```

Сервер слушает порт `3000` по умолчанию; окружение `PORT` может его переопределить. `npm run dev` и `npm run start:preview` используют `3001` для локального предпросмотра.

## Официальные инструкции

- [Coolify: Dockerfile](https://coolify.io/docs/applications/builds/dockerfile)
- [Coolify: Health Checks](https://coolify.io/docs/applications/configuration/health-checks)
- [Next.js: standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)
