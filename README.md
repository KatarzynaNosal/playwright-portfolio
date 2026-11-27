# playwright-portfolio

Portfolio projektów z testów automatycznych w Playwright (JavaScript).

## Co jest w środku

| Projekt Playwright | Testowana strona | Testy |
|---|---|---|
| `saucedemo` | [saucedemo.com](https://www.saucedemo.com) (sklep demo do ćwiczeń) | logowanie, koszyk, wylogowanie |
| `playwright-dev` | [playwright.dev](https://playwright.dev) | tytuł strony głównej, nawigacja do dokumentacji |

### Scenariusze na saucedemo (`tests/saucedemo/`)

- **`login.spec.js`**
  - poprawne logowanie `standard_user` przekierowuje na stronę z produktami,
  - błędne hasło pokazuje komunikat błędu,
  - zablokowany użytkownik (`locked_out_user`) widzi komunikat o blokadzie.
- **`cart.spec.js`**: dodanie produktu do koszyka zmienia przycisk na „Remove”.
- **`logout.spec.js`**: wylogowanie z menu wraca na ekran logowania.

## Wybrane praktyki

- Lokatory oparte o to, co widzi użytkownik (`getByRole`, `getByPlaceholder`, `getByText`), a CSS tylko tam, gdzie nie ma lepszej opcji.
- Powtarzalne kroki przygotowania w `test.beforeEach` (np. logowanie przed testami koszyka i wylogowania).
- Asercje sprawdzają efekt widoczny dla użytkownika (adres i element na stronie).
- Każda strona ma osobny projekt z własnym `baseURL` w `playwright.config.js`.

## Jak uruchomić

Wymagany Node.js.

```bash
npm install
npx playwright install chromium
npx playwright test
```

Przydatne opcje:

```bash
npx playwright test --project=saucedemo   # tylko testy saucedemo
npx playwright test --headed              # z widoczną przeglądarką
npx playwright test --ui                  # tryb interaktywny
npx playwright show-report                # raport HTML z ostatniego uruchomienia
```

## Struktura

```
playwright-portfolio/
├── tests/
│   ├── example.spec.js        # playwright.dev
│   └── saucedemo/
│       ├── login.spec.js
│       ├── cart.spec.js
│       └── logout.spec.js
├── playwright.config.js       # projekty, baseURL, raporty
└── package.json
```
