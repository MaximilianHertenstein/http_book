# Client-Server-Modell und Netzwerkprotokolle

## Client-Server-Modell

Das Client-Server-Modell beschreibt die Aufteilung von Aufgaben in einem Netzwerk.
Client und Server sind Programme, die miteinander kommunizieren.

- Der Client schickt Anfragen an den Server.
- Der Server beantwortet die Anfragen.

<svg class="client-server" viewBox="0 0 600 90" role="img" aria-label="Der Client schickt eine Anfrage an den Server. Der Server schickt eine Antwort zurück." font-family="sans-serif" font-size="16" fill="none" stroke="currentColor">
<rect x="1" y="20" width="110" height="50"/><rect x="479" y="20" width="120" height="50"/>
<path d="M111 35H471M462 30l9 5-9 5M479 55H119M128 50l-9 5 9 5"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="56" y="51">Client</text><text x="539" y="51">Server</text><text x="295" y="26">Anfrage</text><text x="295" y="76">Antwort</text></g>
</svg>

Z. B. kann eine Schülerin auf ihrem iPad die App Untis starten.
Diese ist ein Client.
Die Schülerin kann sich in der App ihren Stundenplan anschauen.
Dabei wird eine Anfrage an den Server geschickt.
Dieser beantwortet die Anfrage mit dem gewünschten Stundenplan.

Sie kann dem Server aber auch eine Aufgabe schicken, z. B. sich für diesen Tag krankzumelden.
Der Server versucht, die Aufgabe zu erledigen, und schickt der Schülerin zurück, ob das geklappt hat.

Im folgenden Diagramm ist der Ablauf von oben nach unten dargestellt.

![Die Untis-App schickt als Client die Anfrage „Stundenplan anzeigen“ an den Server und erhält den Stundenplan. Danach schickt sie die Anfrage „krankmelden“ und erhält die Antwort „hat geklappt“.](diagramme/client_server.svg)

## Netzwerkprotokolle

Die Kommunikation von Client und Server wird über Protokolle geregelt.
In einem Protokoll ist festgelegt, welche Form die Nachrichten haben müssen und wie die Kommunikation abläuft.
