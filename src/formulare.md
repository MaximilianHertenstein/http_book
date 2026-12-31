# Formulare

Auch mit Formularen können HTTP-Anfragen an einen Server geschickt werden.
Dabei wird ebenfalls der Browserinhalt durch den HTML-Code in der Antwort des HTTP-Servers ersetzt.
Die eingegebenen Daten werden mit der Anfrage vom Client zum Server übertragen.

![Der Browser schickt die Eingabe aus dem Formular mit POST /signUpForNewsletter an den HTTP-Server. Der Server antwortet mit 201 Created und einer Seite, die der Browser anzeigt.](diagramme/formular.svg)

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
Wenn das Attribut `type` nicht angegeben wird, hat ein `button` in einem Formular ebenfalls den Typ `submit`.

## Buttons mit name und value

Auch ein `button` kann die Attribute `name` und `value` haben.
Beim Versenden des Formulars wird dann der Wert des Buttons mitgeschickt, auf den geklickt wurde.

```html,http-page,localhost:8080
<form action="/order" method="post">
    <button name="size" value="small">Small</button>
    <button name="size" value="large">Large</button>
</form>
```

Nach einem Klick auf `Large` steht im Request-Body `size=large`. Daran kann der Server erkennen, auf welchen Button geklickt wurde.

## Formulare mit GET

Wenn ein Formular die Methode `GET` verwendet, werden die eingegebenen Daten als [Query-Parameter](./query_parameter.md) in der URL übertragen.

```html,http-page,www.google.com
<form action="/search" method="get">
    <input name="q" value="ghse" />
    <button>Search</button>
</form>
```

Beim Klicken auf den Button wird eine HTTP-GET-Anfrage an `/search?q=ghse` geschickt.
Bei einer Suche ändert sich am Zustand auf dem Server nichts. Deshalb wird hier `GET` und nicht `POST` verwendet.
