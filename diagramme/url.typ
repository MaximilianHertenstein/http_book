#import "stil.typ": *
#diagramm({
  let zeichen = .381 // Breite eines Zeichens der Schrift bei 18pt in cm
  let x = 0
  for (teil, name, farbe) in (("http", [Protokoll], blau), ("://", none, grau), ("github.com", [Server], gruen), (":", none, grau), ("80", [Port], rgb("#b45309")), ("/login", [Pfad], rgb("#8e44ad"))) {
    let breite = teil.len() * zeichen
    content((x, 0), text(font: "Source Code Pro", size: 18pt, fill: farbe, teil), anchor: "mid-west")
    if name != none {
      line((x + .05, -.4), (x + breite - .05, -.4), stroke: 1.5pt + farbe)
      content((x + breite / 2, -.55), text(fill: farbe, name), anchor: "north")
    }
    x += breite
  }
})
