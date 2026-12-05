---
id: 1
date: Not recorded in export
tool: Gemini
model: Not recorded in transcript
stage: planning
---

## Prompt summary
Choose a hosting workflow

## Exact prompt
дай сначала по новому шаги хостинга моих работ

## Complete response
Выложить сайт в интернет можно двумя способами — через Netlify Drop за 30 секунд простым перетаскиванием папки или через InfinityFree, если в правилах задания жёстко указан именно этот хостинг. Для публикации нужны только 4 файла из твоей папки src/: index.html, styles.css, translations.js и app.js.
Вариант 1. Netlify Drop (быстрее всего — за 30 секунд)
1. Открой [https://app.netlify.com/drop](https://app.netlify.com/drop) и войди через кнопку Log in with GitHub.
2. Открой Проводник на компьютере, найди папку src (внутри которой лежат твои 4 файла) и перетащи саму папку src мышкой в окно браузера в область загрузки.
3. Подожди 10–15 секунд — Netlify автоматически развернёт сайт и выдаст рабочую ссылку вида [https://...netlify.app](https://...netlify.app) (при желании имя ссылки можно изменить через Site configuration → Change site name, например на yersaiyn-narbay).
4. Открой полученную https:// ссылку, проверь переключение языков KK / RU / EN, мобильную ширину 375 px и сделай скриншот с видимой адресной строкой для файла docs/evidence/t14_live_https.png.
Вариант 2. InfinityFree (если методичка требует именно его)
1. Открой [https://dash.infinityfree.com/accounts](https://dash.infinityfree.com/accounts), зайди в свой аккаунт if0_43606276 (или нажми Create Account, выбери вкладку Subdomain, введи имя без www и сократи Account Label до KBTU Portfolio, чтобы уложиться в 48 символов).
2. На странице обзора аккаунта нажми File Manager.
3. В открывшемся менеджере дважды кликни по папке htdocs и удали стандартные файлы-заглушки (index2.html или default.php), если они там лежат.
4. Нажми синюю кнопку Upload → Upload File и загрузи все 4 файла из папки src/ (index.html, styles.css, translations.js, app.js) прямо в корень htdocs (без вложенной папки src).
5. Открой в браузере свой адрес строго с https:// и без www. (например, [https://yersaiyn24b031920.infinityfreeapp.com](https://yersaiyn24b031920.infinityfreeapp.com)), проверь работу кнопок и сохрани скриншот экрана с адресной строкой в docs/evidence/t14_live_https.png.
Какой из двух вариантов ты запустил и какая итоговая https://-ссылка получилась, чтобы я сразу вписал её в финальные отчёты и submission.json?

## Output used
The final site uses InfinityFree.

## Problems found
Alternative hosting and timing estimates were suggestions.

## Changes made
Deployed the static site.

## Verification sources
submission/04_Demo.txt
