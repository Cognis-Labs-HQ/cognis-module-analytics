# Zustellantworten prüfen

**Feature-Zweig:** fix-analytics-delivery-responses

## Zustellantworten prüfen

Analytics bestätigt vorgemerkte Aktivitäten erst nach einer erfolgreichen JSON-Antwort ohne Weiterleitung, die die gespeicherte Ereignis-ID enthält. HTML, leere oder ungültige Inhalte und fehlende IDs erzeugen einen wiederholbaren Zustellfehler der Klasse 502; die ursprüngliche Ereignisidentität bleibt für einen späteren Versuch erhalten. Ungültiges JSON wird mit sicheren Statusmetadaten protokolliert; Antwortinhalte werden niemals protokolliert.

## Änderungen

- [221efac](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/221efac097286f2fe90809303620d35bfa873fef)
- [84316b7](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/84316b71a2250f56b4c189ff612ccc83e6b9eec7)
- [759b68e](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/759b68e228455ce78f7a8117172d9833bedf1dde)
- [edcec89](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/edcec8939f1f2123ee9e9b2b954ee9cda85d6f07)
