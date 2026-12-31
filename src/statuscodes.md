# Statuscodes

Die HTTP-Antwort im Kapitel [Grundlagen des HTTP-Protokolls](./grundlagen.md) hat mit dem Statuscode `200` begonnen.
Neben diesem sind auch noch zwei weitere Statuscodes besonders wichtig für uns.

| Code | Bedeutung |
| --- | --- |
| `200` | Die Anfrage wurde erfolgreich bearbeitet. |
| `404` | Die angefragte Ressource konnte nicht gefunden werden. |
| `500` | Bei der Bearbeitung der Anfrage ist ein Fehler auf dem Server aufgetreten. |

Auf dem nachgebauten Server unter `localhost:8080` kannst du alle drei Statuscodes auslösen.
Öffne nacheinander `http://localhost:8080/login`, `http://localhost:8080/gibtsnicht` und `http://localhost:8080/fehler`.

<div class="http-browser" data-url="http://localhost:8080/login"></div>

## Weiterleitungen

Mit dem Statuscode `303` kann ein Server den Browser an eine andere Adresse weiterleiten. Das wird häufig nach `POST`-Anfragen genutzt.
Die neue Adresse steht im Header `location`. Der Browser schickt daraufhin eine `GET`-Anfrage an diese Adresse und zeigt die Antwort an.

![Der Browser schickt POST /order. Der Server speichert die Bestellung und antwortet mit 303 und location: /thanks. Der Browser schickt GET /thanks, erhält die Seite mit dem Statuscode 200 und zeigt sie an.](diagramme/weiterleitung.svg)

Mit der folgenden Anfrage wird etwas bestellt.

```http,http-request
POST /order HTTP/1.1
Host: localhost:8080
Content-Type: application/x-www-form-urlencoded

amount=2
```

Zuerst erscheint die Antwort mit dem Statuscode `303`. Darunter stehen die zweite Anfrage und die zweite Antwort.

Wenn die Seite nach der Weiterleitung neu geladen wird, wird nur die `GET`-Anfrage wiederholt.
Ohne die Weiterleitung würde die `POST`-Anfrage noch einmal geschickt und damit doppelt bestellt werden.
