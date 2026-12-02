# Unterrichtsbildschirm

Tafelbildschirm für den Unterricht an der Louis-Lepoix-Schule. Läuft im Browser, funktioniert offline und lässt sich als App installieren.

**Aufbau:** Oben stehen Schullogo, Thema der Stunde, Uhrzeit und Datum. Darunter liegt ein weißes Blatt. Über die Leiste unten lassen sich Fenster einfügen, die man frei verschieben und an der unteren rechten Ecke vergrößern kann. Die Anordnung wird automatisch gespeichert.

**Werkzeuge:** Checkliste, Timer (ein Timer oder ein Stundenablauf), Stoppuhr, Lernziel, Hinweise, freier Text, Ampel, Arbeitsform, Buzzer (Applaus, Oh schade, Tusch, Richtig, Falsch, Trommelwirbel, Spannung, Gong – Tasten 1–8; Aufnahmen unter CC0, Quellen in `sounds/QUELLEN.md`), QR-Code, PDF (auch Bilder; per Drag & Drop oder über die Leiste) und YouTube-Video. Jedes Fenster lässt sich über ⛶ groß anzeigen.

**Schriften:** In Textfenstern und im Checkliste öffnet „Aa“ (oben rechts im Fenster) die Auswahl: Standard, Druckschrift (Atkinson Hyperlegible), Schulschrift (Andika), Handschrift (Caveat), Serifenschrift (Merriweather), Schreibmaschine (Courier Prime) – dazu Größe, Fett und Farbe. Alle Schriften unter SIL Open Font License, Quellen in `fonts/QUELLEN.md`.

**Zeichnen:** Mit dem Schalter links in der Leiste wechselt man zwischen „Bedienen“ und „Zeichnen“ (Taste Z). Zur Auswahl stehen Stift, Textmarker, Linie, Pfeil, Rechteck, Kreis, Oval und Radierer (Linien und Pfeile lassen sich am blauen Punkt in der Mitte zu einer Kurve biegen; Formen antippen, um sie zu verschieben, an den eckigen Griffen zu vergrößern oder Farbe und Stärke zu ändern; Entf löscht die ausgewählte Form), verschiedene Farben, eine stufenlose Strichstärke (Farbe und Stärke merkt sich jedes Werkzeug einzeln) sowie Rückgängig. Fast gerade Textmarker-Striche werden automatisch begradigt. Mit dem Apple Pencil zeichnet nur der Stift, die aufgelegte Hand wird ignoriert.

**Anmerkungen im PDF:** Im Zeichenmodus landet alles, was auf einer PDF-Seite gezeichnet wird, auf genau dieser Seite. Die Anmerkungen bleiben beim Blättern und Zoomen an ihrer Stelle, werden lokal mit der PDF gespeichert und beim PDF-Export auf die passenden Seiten übernommen (als Vektorgrafik). Blättern geht auch im Zeichenmodus über ‹ ›, scrollen mit dem Mausrad.

**Als PDF speichern:** Der Knopf „⤓ Als PDF“ oben rechts erzeugt eine PDF der Stunde. Seite 1 zeigt das Tafelbild, danach folgen Checkliste, Texte und Links als gut lesbarer Text, am Ende alle hochgeladenen PDFs vollständig. In Chrome und Edge lassen sich Name und Speicherort direkt wählen, in anderen Browsern wird die Datei heruntergeladen.

**Hintergrund:** Weiß, Punkte, Kariert oder Liniert.

**Datenschutz:** Es werden keine Schülernamen erfasst. PDFs, Zeichnungen und alle Eingaben werden nur lokal im Browser gespeichert. Es gibt keinen Server, kein Konto und kein Tracking. Videos werden über youtube-nocookie.com eingebettet.

**Tasten:** Leertaste startet oder pausiert den Timer, Z wechselt zum Zeichnen, Strg+Z macht im Zeichenmodus rückgängig, ←/→ oder Bild auf/ab blättern in der PDF (auch mit Presenter), F schaltet den Vollbildmodus um, Esc schließt die Großansicht.

Bibliotheken: qrcode-generator von Kazuhiko Arase (MIT-Lizenz), pdf.js von Mozilla (Apache-2.0, Ordner `pdfjs/`), pdf-lib (MIT) und html-to-image (MIT) im Ordner `lib/`.
