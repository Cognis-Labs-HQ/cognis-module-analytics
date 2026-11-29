# Anwendung

Prüfen Sie Kontoaktivität und moduleigene Ereignisberichte ohne externen Analysedienst.

## Voraussetzungen

Melden Sie sich nach Aktivierung des Moduls als Administrator an. Vollständige Berichte benötigen Datenbank- und Kontodienste.

## Beispiele

1. Als Administrator anmelden und Administration → Analysen öffnen.
2. Einen Zeitraum von 7, 30 oder 90 Tagen wählen und Aktualisieren drücken. Vor der Auswertung auf den Abschluss der Diagramm- und Berichtsanfragen warten.
3. Kontosummen, aktivierte Konten, Aktivität der letzten sieben Tage, Inaktivität seit 30 Tagen und Rollenverteilung mit dem täglichen Registrierungsdiagramm vergleichen. Ereignisberichte enthalten nur an Analytics übermittelte Datensätze, nicht jede Cognis-Aktion.
4. Die letzten Ereignisse prüfen. Nach einem fehlgeschlagenen Abruf bleiben die Bedienelemente für einen erneuten Versuch verfügbar; die Auswahl eines Zeitraums allein aktualisiert keinen abgeschlossenen Bericht.

Installierte Administratorbefehle liefern dieselben Berichte:

```sh
cognisctl modules:analytics:metrics
cognisctl modules:analytics:series 30
cognisctl modules:analytics:eventSummary 30
cognisctl modules:analytics:activityLog 20
```

Ein Administratorereignis erfassen und anschließend lesen:

```sh
cognisctl modules:analytics:activityLog:record report_exported '{"format":"csv"}'
cognisctl modules:analytics:activityLog 1
```

Das Beispiel speichert ein Modulereignis mit nicht geheimen Metadaten. Es liest keine exportierte Datei und überträgt sie nicht an einen externen Analysedienst. Ohne Begrenzung fordert das Ereignisprotokoll alle passenden Datensätze an.

## Erwartete Ergebnisse

Berichte zeigen berechtigte Kontoinformationen und moduleigene Ereignisse im gewählten Zeitraum. Ereignisübermittlung sendet keine Telemetrie an einen externen Analysedienst.

## Fehlerbehebung

Aktualisieren Sie veraltete Diagramme, prüfen Sie Administratorrechte und bei Fehlern die Dienstverfügbarkeit. Ereignismetadaten dürfen keine Geheimnisse oder privaten Nachrichten enthalten.
