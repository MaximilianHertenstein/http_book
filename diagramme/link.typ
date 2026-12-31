#import "stil.typ": *
#diagramm(rundweg(
  text(fill: blau, underline[GitHub-Login]),
  ```
  GET /login HTTP/2
  Host: github.com
  Accept: text/html ...
  ```,
  ```
  HTTP/2 200
  ...
  <html lang="en">
  ...
  <title>Sign in to GitHub
  ```,
  [*Sign in to GitHub*],
))
