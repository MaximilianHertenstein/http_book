# HTTP

Ein mdBook über das HTTP-Protokoll, Links und Formulare mit interaktiven Beispielen.

**📖 Zum Buch:** https://maximilianhertenstein.github.io/http_book/

Zum Bauen genügt mdBook 0.5.4: `mdbook build` oder `mdbook serve`.

## Interaktive Elemente

| Schreibweise | Verhalten |
| --- | --- |
| `<div class="http-browser" data-url="github.com/login"></div>` | Mini-Browser mit Adresszeile |
| Codeblock `html,http-page,github.com` | editierbare HTML-Seite, die im Mini-Browser unter dieser Adresse liegt |
| Codeblock `http,http-request` | editierbare HTTP-Anfrage |

Die Server sind in `src/book_theme/http.js` nachgebaut (`servers`). Es wird nichts über das Netzwerk geschickt.

`code-editor.js` und `code-editor.css` (Editieren, ▶-Button, Beschriftung) sind in `python_book`, `jinja_book`, `fastapi_book` und `http_book` identisch, `mini-browser.js` und `mini-browser.css` in `fastapi_book` und `http_book`.
