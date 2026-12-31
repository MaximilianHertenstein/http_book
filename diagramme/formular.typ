#import "stil.typ": *
#let feld = box(stroke: .7pt + grau, radius: 2pt, inset: 4pt, text(size: 9pt)[joe\@example.com])
#let knopf = box(fill: blau, radius: 2pt, inset: 4pt, text(size: 9pt, fill: white)[Sign up])
#diagramm(rundweg(
  [*Sign up* \ #feld \ #knopf],
  ```
  POST /signUpForNewsletter
  Host: hypermedia.systems
  ...

  email=joe@example.com
  ```,
  ```
  201 Created
  ...

  <h1>Thank you for
  signing up</h1>
  ```,
  [*Thank you for\ signing up*],
))
