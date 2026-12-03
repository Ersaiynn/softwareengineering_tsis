# 02. Content Inventory, Privacy & Ethical Review (T2)

## 1. Personal Data Classification
| Data Item | Classification | Decision / Handling |
| :--- | :--- | :--- |
| Full Name (`Yersaiyn Narbay`) | Public | Published in header and intro as professional identity. |
| University & Major (`KBTU, Information Systems, 2024–Present`) | Public | Published in `intro` and `education` sections. |
| Previous High School (`Secondary School No. 1, Class of 2024`) | Public | Published in `education` section without street address. |
| Public GitHub, LinkedIn, Telegram (`@flamncq`) | Public | Published in `contact` section over HTTPS. |
| Collaborative Repo (`sss0616/kino-kz-pipeline`) | Public | Published with LMS query parameters removed; co-author credited generally as team project. |
| Student ID (`24B031920`) | Restricted | Included only in repository name and `submission.json` per course rules; omitted from public webpage text. |
| Phone Number, Home Address, GPA / Grades, National ID | Private / Omitted | Strictly excluded from both website and Git commit history. |

## 2. Trilingual Content Inventory (`kk` / `ru` / `en`)
| Section (`data-section`) | English (`en`) | Russian (`ru`) | Kazakh (`kk`) |
| :--- | :--- | :--- | :--- |
| `intro` | Yersaiyn Narbay — Information Systems student at KBTU focusing on data collection, schema validation, and reproducible analytical pipelines. | Ерсайын Нарбай — студент программы «Информационные системы» в КБТУ, занимается сбором данных, валидацией схем и воспроизводимыми пайплайнами. | Ерсайын Нарбай — ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті, деректерді жинау, схема валидациясы және аналитикалық конвейерлермен айналысады. |
| `projects` | 1) European Climate & Tourism (`data_collection_sis1`). 2) New York 311 Service Requests (`SIS2_DataCollection`). 3) Kazakhstan Cinema Listings (`kino-kz-pipeline`). | 1) Климат и туризм в Европе (`data_collection_sis1`). 2) Обращения жителей Нью-Йорка (`SIS2_DataCollection`). 3) Киноафиша Казахстана (`kino-kz-pipeline`). | 1) Еуропадағы климат және туризм (`data_collection_sis1`). 2) Нью-Йорк тұрғындарының өтініштері (`SIS2_DataCollection`). 3) Қазақстан киноафишасы (`kino-kz-pipeline`). |
| `education` | 1) Kazakh-British Technical University (KBTU), B.Sc. in Information Systems (2024–Present). 2) Secondary School No. 1, General Secondary Education (Graduated 2024). | 1) Казахстанско-Британский Технический Университет (КБТУ), бакалавриат «Информационные системы» (2024–н.в.). 2) Средняя школа №1, среднее образование (выпуск 2024). | 1) Қазақстан-Британ Техникалық Университеті (ҚБТУ), «Ақпараттық жүйелер» бакалавриаты (2024–қазіргі уақыт). 2) №1 орта мектеп, жалпы орта білім (2024 ж. түлегі). |
| `subjects` | Data Collection & Engineering, Software Engineering, Databases & Algorithms, Computer Networks (Cisco CCNA), Web Development & System Analysis. | Сбор и инженерия данных, Программная инженерия, Базы данных и алгоритмы, Компьютерные сети (Cisco CCNA), Веб-разработка и системный анализ. | Деректерді жинау және инженерия, Бағдарламалық инженерия, Деректер қоры және алгоритмдер, Компьютерлік желілер (Cisco CCNA), Веб-әзірлеу және жүйелік талдау. |
| `activities` | Team lab defenses at KBTU, Almaty tech meetups (Kolesa Junday), football statistical modeling (FPL), and Linux/Git Bash workflow tuning. | Командные защиты лабораторных проектов в КБТУ, IT-встречи в Алматы (Kolesa Junday), футбольная аналитика (FPL) и настройка окружения Linux/Git Bash. | ҚБТУ-дағы командалық зертханалық жұмыстар, Алматыдағы IT-кездесулер (Kolesa Junday), футбол аналитикасы (FPL) және Linux/Git Bash баптау. |
| `plans` | Deepen distributed data processing and backend API skills at KBTU; complete a Data/Backend Engineer internship. | Углубить навыки распределённой обработки данных и бэкенд-разработки в КБТУ; пройти стажировку Data/Backend Engineer. | ҚБТУ-да деректерді таратылған өңдеу және бэкенд дағдыларын тереңдету; Data/Backend Engineer тағылымдамасынан өту. |
| `contact` | Public links to GitHub (`github.com/Ersaiynn`), LinkedIn, and Telegram (`@flamncq`). | Публичные ссылки на GitHub (`github.com/Ersaiynn`), LinkedIn и Telegram (`@flamncq`). | GitHub (`github.com/Ersaiynn`), LinkedIn және Telegram (`@flamncq`) ашық сілтемелері. |
| `privacy` | Static page; uses no cookies, third-party analytics, or server-side data collection. Language and theme stay locally in the browser. | Статическая страница; не использует трекеры и не собирает персональные данные посетителей. Настройки языка и темы хранятся локально в браузере. | Статикалық бет; трекерлерді қолданбайды және келушілердің жеке деректерін жинамайды. Тіл мен тақырып таңдауы тек браузерде сақталады. |

## 3. Asset Sources & Ownership
- **Images & Graphics:** Zero external raster images or third-party icon packs are loaded; all visual dividers, timeline markers, and layout geometry use pure CSS authored specifically for this project.
- **Typography:** Uses native `Georgia` serif for headings and system sans-serif stacks (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`) for body copy—eliminating external font CDN requests and third-party licensing dependencies.

## 4. Privacy & Ethical Risk Assessment
1. **Oversharing:** Mitigated by omitting phone numbers, exact residential address, birth date, and academic grades.
2. **Copyright & Third-Party Attribution:** No third-party stock media or external fonts are used; all code and text are self-authored.
3. **False or Inflated Claims:** All listed subjects, tools (Python, Playwright, Pandera, SQL, Cisco CCNA), and GitHub repositories correspond to actual completed coursework and personal work.
4. **Bias & Quality in AI-Generated Text:** Kazakh and Russian translations generated during vibe-coding are manually reviewed to eliminate awkward machine phrasing or grammatical errors.
5. **Account & URL Security:** No authentication forms or secrets exist in client-side code; external repository links were sanitized to strip MS Teams assignment identifiers.
