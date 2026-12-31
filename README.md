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

`code-editor.js` und `code-editor.css` (Editieren, ▶-Button, Beschriftung) sind in `python_book`, `jinja_book`, `fastapi_book` und `http_book` identisch, `mini-browser.js` und `mini-browser.css` in `jinja_book`, `fastapi_book` und `http_book`.
Sie werden in `fastapi_book` geändert und mit `sh fastapi_book/scripts/copy-shared.sh` in die anderen Bücher kopiert.

## Diagramme

Die Diagramme sind mit [Typst](https://typst.app) 0.15.1 und CeTZ 0.5.3 geschrieben (`diagramme/*.typ`, gemeinsames Aussehen in `stil.typ`). Nach einer Änderung im Buchordner neu erzeugen:

```sh
for f in diagramme/*.typ; do
  [ "$f" = diagramme/stil.typ ] || typst compile "$f" "src/diagramme/$(basename "$f" .typ).svg"
done
```

`stil.typ` wird in `fastapi_book` geändert und mit `copy-shared.sh` in die anderen Bücher kopiert.

## Test

`mdbook build && node tests/browser.mjs` prüft die interaktiven Blöcke in Firefox (Node ab Version 22). Auf GitHub läuft der Test bei jedem Push, getrennt von der Veröffentlichung.
