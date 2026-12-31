#import "stil.typ": *
#diagramm(ablauf(([*Browser*], [*Server*]), (
  (0, 1, `POST /order`),
  (1, [Bestellung wird gespeichert.]),
  (1, 0, [`303`, `location: /thanks`]),
  (0, 1, `GET /thanks`),
  (1, 0, [`200`, Seite]),
  (0, [Seite wird angezeigt.]),
)))
