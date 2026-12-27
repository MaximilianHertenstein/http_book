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
