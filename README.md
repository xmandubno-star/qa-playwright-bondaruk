# QA Test — Playwright TodoMVC

Автотести для [TodoMVC](https://demo.playwright.dev/todomvc) на Playwright + TypeScript.

## Запуск локально

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Тести

| #    | Назва                    | Що перевіряє                                               |
|------|--------------------------|------------------------------------------------------------|
| TC-1 | create a new todo        | Новий елемент з'являється у списку після введення          |
| TC-2 | complete a todo          | Елемент позначається як виконаний, лічильник оновлюється  |
| TC-3 | filter todos             | Фільтри Active / Completed / All показують правильні елементи |
| TC-4 | data persists after reload | Елементи зберігаються в localStorage після перезавантаження |

## CI

Тести запускаються автоматично при push і pull request у гілку `main`.  
HTML-звіт зберігається як артефакт у GitHub Actions протягом 30 днів.

## Який тест може стати нестабільним і чому

**TC-4 (data persists after page reload)** — найбільш схильний до нестабільності.

Тест покладається на збереження даних у `localStorage` між перезавантаженнями.  
Два сценарії де він може впасти:

1. **Паралельний запуск тестів** — якщо інший тест очищає `localStorage` або навігує на ту саму origin одночасно, стан може бути перезаписаний до перевірки.
2. **Timing між записом у localStorage і reload** — якщо React не встигає зберегти стан до того як викликається `page.reload()`, тест побачить порожній список навіть коли функціонал працює коректно.

Щоб зменшити ризик: тести вже запускаються з `workers: 1` у CI, що виключає паралельний конфлікт. Для timing — Playwright чекає на мережеву активність після reload, що достатньо для синхронного запису в localStorage.
