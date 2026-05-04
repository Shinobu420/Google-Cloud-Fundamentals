# Task 4: FaaS (Function as a Service)

## Überblick
Umsetzung der Anwendung nach dem FaaS-Modell (Serverless). Anstatt die gesamte Anwendung (Frontend + Logik) als eine einzige Funktion bereitzustellen, wurden hier zwei spezialisierte, unabhängige Funktionen implementiert. Dies demonstriert die Granularität und Skalierbarkeit von FaaS.

## Implementierte Funktionen

### 1. `getTasks`
Simuliert das Abrufen einer Aufgabenliste aus einer Datenbank.
- **Trigger:** HTTP GET
- **Zweck:** Bereitstellung von Daten für ein Frontend.

**Deployment:**
```bash
gcloud functions deploy getTasks \
    --runtime nodejs18 \
    --trigger-http \
    --allow-unauthenticated \
    --region=europe-west3 \
    --entry-point=getTasks
```

### 2. `addTask`
Simuliert das Hinzufügen einer neuen Aufgabe.
- **Trigger:** HTTP POST
- **Zweck:** Datenverarbeitung und Speicherung (simuliert).

**Deployment:**
```bash
gcloud functions deploy addTask \
    --runtime nodejs18 \
    --trigger-http \
    --allow-unauthenticated \
    --region=europe-west3 \
    --entry-point=addTask
```

## Lokale Entwicklung
Für lokale Tests kann das [Functions Framework](https://github.com/GoogleCloudPlatform/functions-framework-nodejs) genutzt werden. Da mehrere Funktionen in `index.js` exportiert werden, muss das Ziel explizit angegeben werden:

```bash
# Testen von getTasks
npx @google-cloud/functions-framework --target=getTasks --port=8080

# Testen von addTask
npx @google-cloud/functions-framework --target=addTask --port=8081
```

## FaaS-Vorteile in diesem Kontext
- **Skalierbarkeit:** `getTasks` kann unabhängig von `addTask` skalieren (z.B. wenn viel mehr Lese- als Schreibzugriffe erfolgen).
- **Kosteneffizienz:** Kosten entstehen nur bei tatsächlicher Ausführung der jeweiligen Funktion.
- **Wartbarkeit:** Kleinere Code-Einheiten sind einfacher zu testen und zu aktualisieren.
