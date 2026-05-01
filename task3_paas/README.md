# Task 3: PaaS (Platform as a Service)

## Überblick
Bereitstellung der To-Do-Anwendung auf Google App Engine. In diesem Modell übernimmt Google die gesamte Serververwaltung.

## Technische Umsetzung

### 1. App Engine initialisieren
```bash
gcloud app create --region=europe-west3
```

### 2. Konfiguration (app.yaml)
Die `app.yaml` konfiguriert die Laufzeitumgebung und das Routing für die statische Datei:
```yaml
runtime: python39
handlers:
- url: /
  static_files: todo.html
  upload: todo.html
```

### 3. Deployment
Deployen Sie die Anwendung mit folgendem Befehl:
```bash
gcloud app deploy
```
![alt text](image.png)
Nach Abschluss des Deployments kann die App mit `gcloud app browse` im Browser geöffnet werden.
