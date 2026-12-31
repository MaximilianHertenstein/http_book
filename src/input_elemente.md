# Weitere wichtige Einstellungsmöglichkeiten von Input-Elementen

## autofocus

Mit dem Attribut `autofocus` kann festgelegt werden, dass ein `input` ausgewählt ist, nachdem es geladen wurde.
Der Benutzer muss also nicht erst in das Textfeld klicken, um etwas zu schreiben.

```html,http-page,hypermedia.systems
<input autofocus name="email" value="" />
```

Lade die Seite mit dem Button ▶ am Codeblock neu und schreibe direkt los.

## placeholder

Mit dem Attribut `placeholder` kann festgelegt werden, was in dem Textfeld angezeigt wird, bis etwas eingegeben wurde.

```html,http-page,hypermedia.systems
<input placeholder="Type in your email" name="email" value="" />
```

## required

Mit dem Attribut `required` kann festgelegt werden, dass ein Textfeld ausgefüllt werden muss.
Wenn es leer ist, wird das Formular nicht abgeschickt und der Browser zeigt eine Meldung an.

```html,http-page,hypermedia.systems
<form action="/signUpForNewsletter" method="post">
    <input required name="email" value="" />
    <button>Sign up</button>
</form>
```

## number, min und max

Mit `type="number"` kann festgelegt werden, dass in das Textfeld eine Zahl eingegeben werden muss.
Mit den Attributen `min` und `max` können die kleinste und die größte erlaubte Zahl festgelegt werden.

```html,http-page,localhost:8080
<form action="/order" method="post">
    <input type="number" min="1" max="10" name="amount" value="" />
    <button>Order</button>
</form>
```

Gib die Zahl `11` ein und klicke auf `Order`. Das Formular wird nicht abgeschickt.

Diese Einstellungen gelten nur für das Formular. Mit einer selbst geschriebenen Anfrage können trotzdem andere Werte an den Server geschickt werden.
Deshalb müssen die Werte auch auf dem Server überprüft werden.
