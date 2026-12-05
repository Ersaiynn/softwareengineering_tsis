---
id: 4
date: Not recorded in export
tool: Gemini
model: Not recorded in transcript
stage: testing
---

## Prompt summary
Record evidence of the live site

## Exact prompt
подожди что щас мне сделать

## Complete response
1. Сними последний скриншот сайта (t14_live_https.png). Открой [https://ynproject.freepage.cc/](https://ynproject.freepage.cc/) в Chrome так, чтобы в адресной строке был чётко виден замок HTTPS и полный адрес, сделай скриншот и сохрани его в папку docs/evidence/t14_live_https.png (проверь, что там же лежат initial_prompt.md, first_output.png и остальные скриншоты из tests.csv).
      2. Разложи готовые тексты по файлам в VS Code. Создай или обнови файлы из предыдущего сообщения:
      * В корень проекта: README.md, LICENSES.md, submission.json.
      * В папку docs/: 06_deployment.md, 07_reflection.md, 08_checkpoints.md и добавь финальную строку T-14 в docs/tests.csv.
      * В папку submission/: четыре текстовых файла (01_Repo.txt, 02_Source.txt, 03_Live.txt, 04_Tag.txt).
      3. Собери презентацию submission/05_presentation.pptx. В своём тёмно-синем шаблоне Canva сделай 8 слайдов по структуре из предыдущего сообщения, вставь на них скриншоты из docs/evidence/ (первый прототип, десктоп 1366px, языки, мобильный вид 375px и живой сайт с HTTPS) и скачай презентацию в формате .pptx прямо в папку submission/.
      4. Проверь, что всё лежит в корне папки репозитория. Открой папку tsis01-24B031920 на компьютере и убедись, что папки src/, docs/, submission/ и файлы README.md, LICENSES.md, submission.json находятся прямо в корне репозитория, а не внутри лишней вложенной папки.
      5. Запушь финальную версию на GitHub с тегом v1.0. Открой терминал в VS Code в корне репозитория и выполни:
git add .
git commit -m "Release v1.0: live HTTPS deployment and final submission docs"
git tag -a v1.0 -m "TSIS01 final release v1.0"
git push origin main --tags

После пуша открой [https://github.com/Ersaiynn/tsis01-24B031920](https://github.com/Ersaiynn/tsis01-24B031920) в режиме инкогнито: если репозиторий публичный, в разделе тегов горит v1.0, а [https://ynproject.freepage.cc/](https://ynproject.freepage.cc/) открывается с замком HTTPS — всё готово к отправке преподавателю. С какого шага начнём сейчас?

## Output used
The live-site screenshot is present.

## Problems found
This screenshot alone cannot demonstrate every interaction.

## Changes made
Saved the HTTPS screenshot.

## Verification sources
docs/evidence/t14_live_https.png
