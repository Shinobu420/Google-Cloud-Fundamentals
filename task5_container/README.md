# Task 5: Container

## Überblick
Containerisierung der Anwendung mit Docker und Deployment auf Google Kubernetes Engine (GKE) sowie Google Cloud Run.

## Technische Umsetzung

### 1. Lokales Build & Test
```bash
docker build -t todo-app .
docker run -p 8080:80 todo-app
```

### 2. Image in Artifact Registry pushen
Erstellen Sie ein Repository und pushen Sie das Image:
```bash
gcloud artifacts repositories create my-repo --repository-format=docker --location=europe-west3
docker tag todo-app europe-west3-docker.pkg.dev/[PROJECT_ID]/my-repo/todo-app
docker push europe-west3-docker.pkg.dev/[PROJECT_ID]/my-repo/todo-app
```

### 3. Deployment auf Cloud Run
```bash
gcloud run deploy todo-app \
    --image europe-west3-docker.pkg.dev/[PROJECT_ID]/my-repo/todo-app \
    --platform managed \
    --region europe-west3
```

### zugriff während die app privat ist:
```bash
gcloud run services proxy todo-app --region=europe-west3
```
und dann im browser via localhost:8080 aufrufen.

### 4. Deployment auf GKE
1. Cluster erstellen:
   ```bash
   gcloud container clusters create todo-cluster \
    --zone europe-west3-a \
    --disk-type=pd-standard \
    --disk-size=30
   ```
  gcloud setzt die disk size standardmäßig auf 100gb aus irgendeinem grund, das sprengt den ramen für unsere free trial.

2. Deployment & Service (Beispiel-Manifest):
   
   [deployment.yaml here](deployment.yaml)

   Anwenden mit `kubectl apply -f deployment.yaml`.
