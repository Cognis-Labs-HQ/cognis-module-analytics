# Prüfung auf fest codierte Fehlerprotokolle

**Feature-Zweig:** fix-diagnostic-event-review

## Neue Fehlerprotokolle in Pull Requests prüfen

Die automatische Prüfung markiert neue Fehlerprotokolle mit fest codiertem Freitext. Verwenden Sie stabile Ereigniskennungen und strukturierte Metadaten für die Diagnose.

## Diagnoseprüfung aktualisieren

Die Prüfung löst Protokollmeldungen und Aliasse in ihrem jeweiligen Gültigkeitsbereich auf. Fehlen Git oder die Historie des Arbeitsverzeichnisses, meldet CI den übersprungenen Vergleich und setzt den Build fort.

## Änderungen

- [56cd980](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/56cd9808064ef7103c385448bd985be4b42c3ac6)
- [7e44a01](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/7e44a010435f62f447a272ac7f78cf393a9a485a)
