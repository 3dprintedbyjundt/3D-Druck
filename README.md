# 3D printed by Jundt

Webseite für 3D-Druck, Konstruktion und kleine Produkte aus Ziefen.

Eine einzige Seite (`index.html`) mit HTML, CSS und JavaScript, ohne Build-Werkzeuge. Bilder liegen direkt daneben.

- **Start:** 3D-Bühne (WebGL) mit Preisrechner. Eigene STL- und 3MF-Dateien erscheinen auf der Bauplatte, mit Massen und geschätztem Gewicht. Gelesen wird nur im Browser
- **Auftrag:** Anfrage mit Link oder STL- und 3MF-Datei, oder Konstruktion
- **Material:** Material-Finder, Hitzetest, Vergleich
- **Shop:** fünf Produkte mit Warenkorb
- **Konto:** Anmeldung mit E-Mail und Passwort, Bestellungen und Anfragen mit Stand, Offerte annehmen oder ablehnen
- **Infos:** Impressum, AGB, Datenschutz

Konten, Aufträge und Druckdateien liegen in Firebase (Authentication und Firestore). Zu jedem Auftrag geht zusätzlich eine E-Mail über FormSubmit raus.
