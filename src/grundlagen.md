# Grundlagen des HTTP-Protokolls

Das Protokoll HTTP (Hypertext Transfer Protocol) wird eingesetzt, um Inhalte zwischen Client und Server zu übertragen.
Häufig geht es dabei um HTML (Hypertext Markup Language), aber auch andere Formate wie CSS, JavaScript, Bilder oder JSON werden per HTTP übertragen.

<svg class="client-server" viewBox="0 0 600 90" role="img" aria-label="Der Client schickt eine HTTP-Anfrage an den HTTP-Server. Der HTTP-Server schickt eine HTTP-Antwort zurück." font-family="sans-serif" font-size="16" fill="none" stroke="currentColor">
<rect x="1" y="20" width="110" height="50"/><rect x="479" y="20" width="120" height="50"/>
<path d="M111 35H471M462 30l9 5-9 5M479 55H119M128 50l-9 5 9 5"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="56" y="51">Client</text><text x="539" y="51">HTTP-Server</text><text x="295" y="26">HTTP-Anfrage</text><text x="295" y="76">HTTP-Antwort</text></g>
</svg>

Wenn wir in die Adresszeile unseres Browsers `github.com/login` eingeben und Enter drücken, wird eine HTTP-Anfrage versendet.
Das kannst du hier ausprobieren. Unter dem Inhalt des Browsers erscheinen dann die Anfrage und die Antwort.
Die Server in diesem Buch sind nachgebaut und ihre Antworten vereinfacht. Es wird nichts ins Internet geschickt.

<div class="http-browser" data-url="github.com/login"></div>

## Die HTTP-Anfrage

Die folgende Darstellung ist vereinfacht:

```http
GET /login HTTP/2
Host: github.com
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8
...
```

In der ersten Zeile stehen

- die verwendete HTTP-Methode (`GET`),
- der Pfad zu der abgefragten Seite (`/login`),
- die verwendete Version des Protokolls (`HTTP/2`).

Anschließend folgen die HTTP-Header.
Jeder Header hat einen Namen und einen Wert.
Zum Beispiel hat der Header `Host` den Wert `github.com`.
Das gibt an, dass der Name des angefragten Servers `github.com` lautet.
Im zweiten Header ist angegeben, dass der Client HTML-Code als Antwort bevorzugt, aber auch noch eine Reihe anderer Formate wie z. B. XML akzeptiert.

## Die HTTP-Antwort

Der HTTP-Server `github.com` schickt daraufhin eine Antwort, die folgendermaßen beginnt:

```http
HTTP/2 200
date: Thu, 04 Sep 2025 15:55:26 GMT
content-type: text/html; charset=utf-8
...
```

In der ersten Zeile steht neben der HTTP-Version der Statuscode `200`.
Das bedeutet, dass die Anfrage ohne Probleme beantwortet werden konnte.
Der Header `content-type` gibt an, welches Format die Antwort des Servers hat.
In diesem Fall wurde also mit HTML-Code geantwortet.

Nach den Headern folgt der eigentliche Inhalt der Nachricht.

```html
<!DOCTYPE html>
<html lang="en">
...
  <title>Sign in to GitHub</title>
...
</html>
```

Der Browser rendert den HTML-Code korrekt, da er durch das Lesen des Headers `content-type` weiß, dass die Antwort des Servers HTML-Code ist.

Der gesamte Ablauf ist noch einmal im folgenden Schaubild zu sehen.

```text,schaubild
┌────────────────────────┐      ┌─HTTP REQUEST────────────────┐
│ BROWSER              X │      │                             │
├────────────────────────┤      │ GET /login HTTP/2           │
│ ┌────────────────────┐ │      │ Host: github.com            │
│ │  github.com/login  │ │      │ Accept: text/html ...       │
│ └────────────────────┘ │      └─────────────────────────────┘
│                    ────┼───────────┐
│                        │           │
│                        │           │
└────────────────────────┘           │
                              ┌──────▼──────┐
                              │   H T T P   │
                              │ S E R V E R │
                              └──────┬──────┘
┌────────────────────────┐           │
│ BROWSER              X │           │
├────────────────────────┤           │
│                        │           │
│ Sign in to GitHub      │ ◀─────────┘
│                        │
│                        │      ┌─HTTP RESPONSE───────────────┐
│ ────────────────────── │      │                             │
│  ....                  │      │ HTTP/2 200                  │
│                        │      │ ...                         │
└────────────────────────┘      │ <html lang="en">            │
                                │ ....                        │
                                │ <title>Sign in to GitHub    │
                                └─────────────────────────────┘
```
