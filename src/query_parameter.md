# Query-Parameter

Wenn man GHSE googelt, wird eine HTTP-Anfrage an die folgende URL gesendet:

`https://www.google.com/search?q=ghse&...`

Hinter dem Pfad `/search` steht ein Fragezeichen.
Dahinter wird mit `q=ghse` angegeben, wonach gesucht wurde.
Dabei handelt es sich um einen Query-Parameter.
In diesem Beispiel hat er den Namen `q` und den Wert `ghse`.

Ändere den Wert des Query-Parameters und beobachte die Anfrage und die Antwort.

<div class="http-browser" data-url="https://www.google.com/search?q=ghse"></div>

Danach können weitere Query-Parameter folgen.
Zwischen zwei Query-Parametern steht ein `&`, z. B. `https://www.google.com/search?q=ghse&hl=de`.
