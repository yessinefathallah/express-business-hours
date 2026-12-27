# Express Business Hours

[Deutsch](#deutsch) · [English](#english)

## Deutsch

Diese kleine Website zeigt, wie eine Express-Middleware den Zugriff auf drei Seiten je nach Uhrzeit steuert. Für die Startseite (`/`), die Dienste (`/services`) und die Kontaktseite (`/contact`) gilt derselbe Zeitplan.

| Serverzeit | Antwort |
| --- | --- |
| Montag bis Freitag ab 09:00 Uhr und vor 17:00 Uhr | Gewünschte Seite (HTTP 200) |
| Ab 17:00 Uhr, vor 09:00 Uhr und am Wochenende | Hinweis auf die Öffnungszeiten (HTTP 503) |

Die CSS-Datei ist immer erreichbar. So bleibt auch die Seite mit den Öffnungszeiten lesbar. Die App verwendet Node.js, Express, statische HTML-Dateien und CSS.

### Lokal starten

Installiere Node.js 22 oder neuer und npm. Führe im Projektordner diese Befehle aus.

```sh
npm ci
npm start
```

Öffne [localhost:3000](http://localhost:3000). Maßgeblich ist die Zeitzone des Servers. Sie wird beim Start im Terminal angezeigt. Unter Linux und macOS kannst du mit `TZ=Europe/Berlin npm start` die deutsche Ortszeit verwenden.

Mit `npm test` prüfst du Öffnungs- und Schließzeiten, Wochenenden, Navigation und CSS. Die Tests verwenden feste Uhrzeiten und laufen auch außerhalb der Öffnungszeiten.

### Was ich gelernt habe

Ich habe gelernt, wie wichtig es ist, die Zeitzone ausdrücklich festzulegen und Grenzfälle wie Punkt 09:00 und 17:00 Uhr zu prüfen. Außerdem habe ich gelernt, die Zeitprüfung von der Darstellung der HTML-Seiten zu trennen. So erhält jede Anfrage die passende Seite.

## English

This small website demonstrates how Express middleware controls access to three pages by time of day. Home (`/`), Services (`/services`) and Contact (`/contact`) share one schedule.

| Server time | Response |
| --- | --- |
| Monday to Friday from 09:00 up to but excluding 17:00 | Requested page (HTTP 200) |
| From 17:00, before 09:00 and on weekends | Closed page with opening hours (HTTP 503) |

The stylesheet stays available so the closed page keeps its layout. The app uses Node.js, Express, static HTML and CSS.

### Run locally

Install Node.js 22 or later and npm. From the project directory, run these commands.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). The server uses its local time zone and prints it at startup. On Linux and macOS, run `TZ=Europe/Berlin npm start` to use German local time.

Run `npm test` to check opening and closing times, weekends, navigation and CSS. The tests use fixed times and work even when the site is closed.

### What I learned

I learned why accurate availability checks depend on choosing a time zone explicitly and testing boundaries such as exactly 09:00 and 17:00. Keeping the time check separate from HTML presentation also helped me serve the right page for each request.
