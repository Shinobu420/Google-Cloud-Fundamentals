# Task 2: IaaS (Infrastructure as a Service)

## Überblick
Bereitstellung der To-Do-Anwendung auf einer virtuellen Maschine in der Google Compute Engine.

## Technische Umsetzung

### 1. VM Instanz erstellen
Erstellen Sie eine VM über die Console oder per CLI:
```bash
gcloud compute instances create todo-vm \
    --zone=europe-west3-a \
    --machine-type=e2-micro \
    --image-family=debian-11 \
    --image-project=debian-cloud
```
![alt text](image.png)
### 2. Firewall-Regel einrichten
## (wir verwenden für die sicherheit der übung gcloud compute ssh, and gcloud proxy, aber um dployments im internet zu ermöglichen, wär diese Regel nötig)

GCP blockiert standardmäßig alle eingehenden Ports außer 80/443. Erstellen Sie eine Regel für Port 8080:
```bash
gcloud compute firewall-rules create allow-http-8080 \
    --direction=INGRESS \
    --priority=1000 \
    --network=default \
    --action=ALLOW \
    --rules=tcp:8080 \
    --source-ranges=0.0.0.0/0
```
#### aufbau:
 - allow-http-8080
   - name der regel (wie in windows/vgl)
 - direction=INGRESS
   - nur für eingehende daten
 - priority=1000
   - geht von 0 bis 65535, weniger = higher priority
 - network=default
   - netzwerk (hier standardnetzwerk)
 - action=ALLOW
   - daten verkehr zulassen
 - rules=tcp:8080
   - nur tcp auf port 8080 durch diese regel erlaubt
 - source-ranges=0.0.0.0/0
   - zugriff von jeder IP erlaubt, format ist ip/maske um es auf ip-ranges zu beschränken.


### 3. Anwendung übertragen und starten
Verbinden Sie sich per SSH mit der VM:
```bash
gcloud compute ssh todo-vm --zone=europe-west3-a
```
![alt text](image-1.png)
Auf der VM:
1. kopieren Sie die todo.html Datei auf die vm
   ```bash
   gcloud compute scp ./todo.html todo-vm:~/ --zone=europe-west3-a
   ```
2. Starten Sie einen einfachen Python-Webserver:
   ```bash
   python3 -m http.server 8080
   ```

### 4. Verbindung
```bash
gcloud compute ssh todo-vm --zone=europe-west3-a -- -L 8080:localhost:8080
```
Liste ist erreichbar unter:
`http://localhost:8080/todo.html`