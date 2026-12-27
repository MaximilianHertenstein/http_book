# Links

Link-Elemente haben in HTML die folgende Form:

```html,http-page,localhost:8080
<a href="http://github.com/login">GitHub-Login</a>
```

Der Wert des Attributs `href` ist eine URL. Beim Klicken auf den Link wird eine HTTP-GET-Anfrage an diese Adresse geschickt.

```text,schaubild
┌────────────────────────┐      ┌─HTTP REQUEST────────────────┐
│ BROWSER              X │      │                             │
├────────────────────────┤      │ GET /login HTTP/2           │
│ ┌────────────────────┐ │      │ Host: github.com            │
│ │ GitHub-Login       │ │      │ Accept: text/html ...       │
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

Klicke im Browser auf den Link. Unter dem Inhalt des Browsers erscheinen dann die Anfrage und die Antwort.
Wenn der Browser die Antwort erhalten hat, ersetzt er seinen gesamten momentanen Inhalt durch den HTML-Code in der Antwort des HTTP-Servers.

Du kannst den HTML-Code ändern. Mit dem Button ▶ am Codeblock lädst du die Seite neu.

## Relative Adressen

Die Adresse in einem Link kann auch nur aus einem Pfad bestehen.
Man spricht dann von einer relativen Adresse.

```html,http-page,github.com
<a href="/login">Sign in</a>
```

Wenn dieser Link auf der Seite `github.com` steht, wird beim Klicken auf den Link eine HTTP-GET-Anfrage an `github.com/login` geschickt.
