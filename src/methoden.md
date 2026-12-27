# HTTP-Methoden

Die HTTP-Anfrage, die wir im letzten Kapitel gesehen haben, hatte die Methode `GET`.
Es gibt eine Vielzahl von HTTP-Methoden.
Wir benötigen neben dieser Methode aber nur noch eine weitere.

## GET

Die Methode `GET` wird genutzt, um Inhalte abzufragen.
Bei `GET`-Anfragen sollte sich am Zustand auf dem Server nichts ändern.

Hier kannst du eine Anfrage selbst schreiben. Der Button ▶ zum Abschicken erscheint, wenn du mit der Maus über den Block fährst.

```http,http-request
GET /login HTTP/2
Host: github.com
```

## POST

Die Methode `POST` wird genutzt, um Daten vom Client zum Server zu übertragen.
Dies kann zu einer Zustandsänderung führen.
Z. B. würde das Anmelden bei einem Newsletter per `POST`-Anfrage übertragen werden.
Bei `POST`-Anfragen können Informationen wie z. B. eine eingegebene E-Mail-Adresse als Schlüssel-Wert-Paar (z. B. `email=joe@example.com`) im Request-Body übertragen werden.
Der Request-Body steht nach den Headern, getrennt durch eine Leerzeile.

```text,schaubild
┌────────────────────────┐      ┌─HTTP REQUEST────────────────┐
│ BROWSER              X │      │                             │
├────────────────────────┤      │ POST /                      │
│                        │      │ Host: hypermedia.systems    │
│ SIGN UP                │      │ ...                         │
│ ┌────────────────────┐ │      │ email=joe@example.com       │
│ │ joe@example.com    │ │      └─────────────────────────────┘
│ └────────────────────┘ │
│ ┌─────────┐        ────┼───────────┐
│ │ Sign up │            │           │
│ └─────────┘            │           │
└────────────────────────┘           │
                              ┌──────▼──────┐
                              │   H T T P   │
                              │ S E R V E R │
                              └──────┬──────┘
┌────────────────────────┐           │
│ BROWSER              X │           │
├────────────────────────┤           │
│                        │           │
│ THANK YOU FOR SIGNING  ◀───────────┘
│ UP                     │
│                        │      ┌─HTTP RESPONSE───────────────┐
│                        │      │                             │
│                        │      │ 201 Created                 │
│                        │      │ ...                         │
└────────────────────────┘      │ <h1>Thank you for signing   │
                                │ up</h1>                     │
                                └─────────────────────────────┘
```

Quelle: <https://hypermedia.systems/hypermedia-a-reintroduction/#_form_tags>

Diese Anfrage kannst du hier selbst abschicken.

```http,http-request
POST / HTTP/2
Host: hypermedia.systems
Content-Type: application/x-www-form-urlencoded

email=joe@example.com
```

Der Server antwortet hier mit dem Statuscode `201`. Er bedeutet, dass durch die Anfrage etwas neu angelegt wurde, in diesem Fall die Anmeldung.
