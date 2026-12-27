# URLs

Eine URL gibt eindeutig an, wo sich eine Ressource befindet und wie auf diese zugegriffen werden kann.
Z. B. ist `http://github.com/login` eine URL zu einer Ressource.
Diese hat die folgenden Bestandteile:

| Bestandteil | im Beispiel |
| --- | --- |
| Das verwendete Protokoll | `http` |
| Der Name des Servers | `github.com` |
| Der Pfad zur angefragten Ressource | `/login` |

## Port

Ein Server lauscht auf einem bestimmten **Port** auf eingehende Anfragen.
Bei HTTP ist der Standardport `80`, sodass er in der URL weggelassen werden kann.
In der Entwicklung wird häufig Port `8080` genutzt, z. B. wenn man lokal einen eigenen HTTP-Server startet.
Der Port wird in der URL mit einem Doppelpunkt nach dem Servernamen angegeben, z. B. `http://localhost:8080/login`.

Öffne die URL und achte darauf, wo ihre Bestandteile in der HTTP-Anfrage stehen.

<div class="http-browser" data-url="http://localhost:8080/login"></div>

## HTTPS

Viele URLs beginnen mit `https`. HTTPS ist die verschlüsselte Variante von HTTP und hat den Standardport `443`.
Server wie `github.com` leiten Anfragen an `http`-Adressen auf `https` um. Deshalb zeigt der Browser in diesem Buch `https://github.com/login` an, auch wenn du `http://github.com/login` eingibst.

## Relative URLs

Eine URL kann auch relativ angegeben werden.
Wenn z. B. auf der Seite `github.com` ein Link auf die URL `/login` verweist, führt der Browser beim Klick auf den Link eine HTTP-Anfrage an die Adresse `github.com/login` durch.
