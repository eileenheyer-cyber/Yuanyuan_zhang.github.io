/* German texts for tech.js, used only by how-it-is-built-de.html. Key = English text in tech.js */
window.DE={
'0 means guest':'0 heißt Gast','text':'Text','text, with VAT':'Text, mit MwSt.','space, capitals':'Leerzeichen, Großbuchstaben','*guest':'*Gast','*number':'*Zahl','*one spelling':'*eine Schreibweise','*without VAT':'*ohne MwSt.','*purchase price':'*Einkaufspreis','*21.93 − 16.00':'*21.93 − 16.00',
'Exactly what the shop sent':'Genau so, wie der Shop es liefert',
'Amounts are still text and the email is written the way the customer typed it. If a figure looks wrong later, this is where you check it.':'Beträge sind noch Text, und die E-Mail steht so da, wie sie eingetippt wurde. Wirkt eine Zahl später falsch, lässt sie sich hier nachprüfen.',
'Same order, clean types':'Dieselbe Bestellung, saubere Datentypen',
'Text becomes numbers, empty values become NULL and emails get one spelling, so the same customer is not counted twice. Test orders are left out here.':'Aus Text werden Zahlen, leere Werte werden zu NULL, und E-Mails bekommen eine einheitliche Schreibweise. So wird niemand doppelt gezählt. Testbestellungen fallen hier weg.',
'Ready to answer questions':'Bereit für Fragen',
'The order line now has its cost and margin. The customer is only a number: no name, no email, no address.':'Die Bestellposition hat jetzt Kosten und Marge. Der Kunde ist nur noch eine Nummer: kein Name, keine E-Mail, keine Adresse.',
'Example calculation':'Beispielrechnung','A decision, not a table':'Eine Entscheidung statt einer Tabelle',
'€5.93 margin looks fine until the parcel and the payment fee are taken off. So this sale lost money, and the price needs to change.':'5,93 € Marge sehen gut aus, bis Paket und Zahlungsgebühr abgezogen sind. Dieser Verkauf hat also Geld gekostet, und der Preis muss sich ändern.',
'Gross margin':'Rohertrag','from the mart':'aus dem Mart','Parcel':'Paket','Payment fee':'Zahlungsgebühr','Left':'Bleibt übrig','!loss':'!Verlust','Suggested price':'Vorgeschlagener Preis','*instead of €29':'*statt 29 €','€5.93':'5,93 €','−€5.50':'−5,50 €','−€0.82':'−0,82 €','−€0.39':'−0,39 €','€34':'34 €',
'error':'Fehler',
'42% of the orders are missing, and the limit is 10%. The run stops before the finished tables are touched, so the dashboards keep the last good state.':'42 % der Bestellungen fehlen, erlaubt sind 10 %. Der Lauf stoppt, bevor die fertigen Tabellen verändert werden. Die Dashboards behalten also den letzten guten Stand.',
'All shown checks passed. The finished tables were replaced in one transaction, then checked again.':'Alle gezeigten Prüfungen sind bestanden. Die fertigen Tabellen wurden in einer Transaktion ersetzt und danach noch einmal geprüft.',
'Overview: sales grew until December, but December lost money.':'Überblick: Der Umsatz wuchs bis Dezember, aber im Dezember blieb ein Verlust.',
'Products: which ones carry the shop, with margin and refunds.':'Produkte: welche den Shop tragen, mit Marge und Erstattungen.',
'Marketing: from visit to order, and what the ads cost per order.':'Marketing: vom Besuch bis zur Bestellung und was die Werbung pro Bestellung kostet.',
'Customers: numbers instead of names, and who came back.':'Kunden: Nummern statt Namen und wer wiedergekommen ist.',
'Copy':'Kopieren','Check':'Prüfen','Build':'Aufbauen',
'Shop orders':'Shop-Bestellungen','Orders, products, stock and refunds':'Bestellungen, Produkte, Bestand und Erstattungen',
'Website visits':'Website-Besuche','Who came, from where, and what the ads cost':'Wer kam, woher, und was die Werbung kostet',
'Google searches':'Google-Suchen','What people typed before they found the shop':'Was vor dem Besuch im Shop gesucht wurde',
'Parcels':'Pakete','What each delivery really cost':'Was jede Lieferung wirklich gekostet hat',
'Running costs':'Betriebskosten','Software, fees and other bills':'Software, Gebühren und andere Rechnungen',
'Newsletters':'Newsletter','Opens, clicks and orders per campaign':'Öffnungen, Klicks und Bestellungen pro Kampagne',
'Is the data complete?':'Sind die Daten vollständig?','If not, the run stops here':'Wenn nicht, stoppt der Lauf hier',
'Finished tables':'Fertige Tabellen','Sales, costs and profit in one place':'Umsatz, Kosten und Gewinn an einem Ort',
'Do the totals add up?':'Stimmen die Summen?','A last test on the finished tables':'Letzte Prüfung der fertigen Tabellen',
'Collect sales and visits':'Verkäufe und Besuche holen','Collect costs and newsletters':'Kosten und Newsletter holen','Check and build':'Prüfen und aufbauen',
'All 9 steps finished':'Alle 9 Schritte fertig','Step':'Schritt','of 9:':'von 9:','Play again':'Noch einmal','Skip':'Überspringen'};
window.DE_TR=[
`<small>Frage aus dem Shop, zusammen mit dem, was auf dem Bildschirm steht</small><pre>[Screen: Overview, 2026]

Warum blieb im Dezember so wenig übrig?</pre>`,
`<small>Simulierter Tool-Aufruf. Das Modell kann kein eigenes SQL schreiben.</small><pre>tool:  monthly_trend
input: {}</pre><br><small>Fester Python-Code liefert, gekürzt</small><pre>{"month": "2026-11", "net_sales": 5168.77,
 "gross_margin": 2291.27, "ads": 697.90,
 "contribution": 641.28}
{"month": "2026-12", "net_sales": 6464.34,
 "gross_margin": 2847.64, "ads": 1788.82,
 "contribution": -102.53}</pre>`,
`<small>Die Werbekosten fallen auf, also fragt es beide Monate ab</small><pre>tool:  marketing_summary
input: {"start_date": "2026-11-01",
        "end_date":   "2026-11-30"}
input: {"start_date": "2026-12-01",
        "end_date":   "2026-12-30"}</pre><br><small>Fester Python-Code liefert Google Ads für November und Dezember</small><pre>{"cost": 697.90,  "orders": 26, "roas": 2.73}
{"cost": 1788.82, "orders": 27, "roas": 0.99}</pre>`,
`<small>Simulierte Antwort, nicht von einem verbundenen Modell geschrieben</small><div class="say"><p><b>Im Dezember blieb ein Verlust von 103 €, vor allem wegen Google Ads.</b></p><p>Die Werbekosten stiegen von 698 € auf 1.789 €, die Bestellungen über Anzeigen aber nur von 26 auf 27. Umsatz und Rohertrag waren höher als im November.</p><p>Nächster Schritt: prüfen, welche Kampagne das zusätzliche Budget bekommen hat, und es vor Januar senken.</p></div>`];
