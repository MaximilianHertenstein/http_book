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
