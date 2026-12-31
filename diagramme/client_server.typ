#import "stil.typ": *
#diagramm(ablauf(([*Client*\ Untis-App], [*Server*]), (
  (0, 1, [Anfrage: Stundenplan anzeigen]),
  (1, 0, [Antwort: Stundenplan]),
  (0, 1, [Anfrage: krankmelden]),
  (1, 0, [Antwort: hat geklappt]),
)))
