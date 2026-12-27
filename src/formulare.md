# Formulare

Auch mit Formularen können HTTP-Anfragen an einen Server geschickt werden.
Dabei wird ebenfalls der Browserinhalt durch den HTML-Code in der Antwort des HTTP-Servers ersetzt.
Die eingegebenen Daten werden mit der Anfrage vom Client zum Server übertragen.

```text,schaubild
┌────────────────────────┐      ┌─HTTP REQUEST────────────────┐
│ BROWSER              X │      │                             │
├────────────────────────┤      │ POST /signUpForNewsletter   │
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

Ein Formular kann folgendermaßen erstellt werden.
Im Browser darunter kannst du eine E-Mail-Adresse eingeben und das Formular abschicken.

```html,http-page,hypermedia.systems
<form action="/signUpForNewsletter" method="post">
    <input name="email" value="" />
    <button type="submit">Sign up</button>
</form>
```

## Das form-Element

Das `form`-Element hat zwei Attribute.

| Attribut | Bedeutung |
| --- | --- |
| `action` | Adresse, an die die HTTP-Anfrage mit den eingetragenen Daten geschickt werden soll |
| `method` | HTTP-Methode, die zum Senden der Daten genutzt werden soll. Nur `GET` und `POST` können verwendet werden. |

## Das input-Element

In dem `form`-Element befindet sich ein `input`-Element.
Dieses hat auch zwei Attribute.

- `name` ist der Name, unter dem der eingetragene Wert verschickt wird. Im Beispiel oben ist der Wert dieses Attributs `email`. Deshalb wird nach der Eingabe von `joe@example.com` beim Versenden des Formulars die Information `email=joe@example.com` mitgeschickt. Dabei handelt es sich um einen *Form-Parameter*. Sonderzeichen werden für die Übertragung umgewandelt. In der Anfrage steht deshalb `%40` statt `@`.
- `value` ist der Wert, der direkt nach dem Laden des Elements in dem Textfeld steht. In unserem HTML-Code steht `value=""`. Deshalb ist das Textfeld beim Laden der Seite leer.

## Das button-Element

Weil der `button` sich im Formular befindet und den Typ `submit` hat, kann er verwendet werden, um das Formular abzuschicken.
