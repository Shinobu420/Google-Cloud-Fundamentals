# To-Do Listen Anwendung – Google Cloud Deployment

Dieses Repository enthält eine To-Do Listen Anwendung, die in verschiedenen Cloud-Modellen auf der Google Cloud Platform (GCP) bereitgestellt wird.

## Projektstruktur

Die Abgabe ist entsprechend der technischen Anforderungen (Punkt 2 des PDF) in folgende Unterordner gegliedert:

- [**Task 1: Cloud-Grundlagen**](./task1_cloud_grundlagen/): Einrichtung der GCP-Umgebung und Kostenkontrolle.
- [**Task 2: IaaS**](./task2_iaas/): Deployment auf einer virtuellen Maschine (Compute Engine).
- [**Task 3: PaaS**](./task3_paas/): Deployment auf der Google App Engine.
- [**Task 4: FaaS**](./task4_faas/): Umsetzung als serverlose HTTP-Funktion (Cloud Functions).
- [**Task 5: Container**](./task5_container/): Containerisierung mit Docker und Deployment auf GKE & Cloud Run.

Jeder Ordner enthält eine eigene `README.md` mit detaillierten Anweisungen und den notwendigen Konfigurationsdateien/Skripten.

## Anwendung
Die Anwendung ist eine einfache Single-Page-App (HTML/JS), die To-Do-Listen im `localStorage` des Browsers verwaltet.
- Datei: `todo.html`

#  Technische Reflexion: Cloud-Deployment Modelle
Diese Dokumentation reflektiert die Implementierung und den Vergleich verschiedener Cloud-Servicemodelle

---

## 1. Cloud-Grundlagen & Setup
Der Einstieg erfolgte über die Einrichtung der **Google Cloud Platform (GCP)**:
* **Projektverwaltung:** Konfiguration von Billing-Accounts und IAM-Berechtigungen.
* **Tools:** Aktive Nutzung der **Cloud Console** für das visuelle Management und des **Google Cloud SDK (gcloud)** für automatisierte Deployments über das lokale Terminal.

---

## 2. IaaS: Infrastructure as a Service (Compute Engine)
Die Bereitstellung erfolgte auf einer virtuellen Maschine (VM).
* **Betriebsaufwand:** Hoch. Manuelle SSH-Verbindung und Server-Initialisierung nötig.
* **Skalierbarkeit:** Eingeschränkt (manuell). Instanzen müssen händisch skaliert werden.
* **Kosten:** Fixe Instanzkosten pro Laufzeit, unabhängig von der tatsächlichen Auslastung.
* **Sicherheit:** Volle Nutzerverantwortung (z.B. OS-Patches & explizite Firewall-Regeln für Port 8080).
* **Einsatzszenario:** Legacy-Software, komplexe Netzwerk-Konfigurationen oder volle Kontrolle über den Kernel.

---

## 3. PaaS: Platform as a Service (App Engine)
Deployment der Anwendung über eine verwaltete Plattform mittels `app.yaml`.
* **Betriebsaufwand:** Niedrig. Fokus auf dem App-Code statt auf der Serverwartung.
* **Skalierbarkeit:** Automatisch (Scale-to-Zero bei Inaktivität).
* **Kosten:** Ressourcenbasiert. Kosten entstehen nur bei aktiven Instanzen.
* **Sicherheit:** Shared Responsibility. Google verwaltet SSL, OS-Updates und Runtime-Sicherheit.
* **Einsatzszenario:** Standard-Webanwendungen und APIs mit schnellen Release-Zyklen.

---

## 4. FaaS: Function as a Service (Cloud Functions)
Umsetzung fachlicher Logik als zustandslose, ereignisgesteuerte HTTP-Funktionen.
* **Implementierung:** Sehr gering. Nur der Funktions-Code (Python/Node.js) wird deployt.
* **Kosten:** Pay-per-Execution. Abrechnung nach Millisekunden der Ausführungszeit.
* **Skalierbarkeit:** Hochgradig elastisch. Jede Anfrage triggert eine neue Ausführung.
* **Sicherheit:** Granular über Service-Accounts steuerbar.
* **Einsatzszenario:** Webhooks, Datenverarbeitungspipelinen oder isolierte Backend-Logik.

---

## 5. Containerisierung (Docker, GKE & Cloud Run)
Die Anwendung wurde modernisiert, indem sie in Docker-Images gekapselt wurde.

*   **Implementierungsaufwand:** Mittel. Es ist Expertenwissen für die Erstellung effizienter Dockerfiles und die Orchestrierung (YAML-Manifeste für GKE) erforderlich.
*   **Kosten:**
    *   **Cloud Run:** Sehr effizient durch Pay-per-Request und Scale-to-Zero.
    *   **GKE:** Höher, da Cluster-Management-Gebühren und Kosten für dauerhaft laufende Nodes anfallen.
*   **Skalierbarkeit:**
    *   **Cloud Run:** Extrem schnell und automatisch (horizontal).
    *   **GKE:** Hochgradig konfigurierbar durch Horizontal Pod Autoscaler (HPA) und Cluster Autoscaler.
*   **Sicherheit:** Hoch. Container bieten Prozess-Isolierung. In GKE können zudem granulare Network Policies und Pod Security Standards definiert werden.
*   **Einsatzszenario:**
    *   **Cloud Run:** Ideal für zustandslose Microservices und Web-Apps.
    *   **GKE:** Komplexe Enterprise-Architekturen, die volle Kontrolle über die Orchestrierung und das Netzwerk benötigen.

---

## Strukturierter Vergleich der Varianten

| Kriterium | IaaS (VM) | PaaS (App Engine) | FaaS (Functions) | Container (Cloud Run) |
| :--- | :--- | :--- | :--- | :--- |
| **Abstraktion** | Hardware/OS | Laufzeitumgebung | Einzelne Funktion | App-Container |
| **Implementierung** | Hoch (Setup) | Mittel (Config) | Minimal (Code) | Mittel (Docker) |
| **Verantwortung** | Nutzer (Max) | Google (Medium) | Google (Max) | Geteilt |
| **Abrechnung** | Instanzbasiert | Ressourcenbasiert | Pro Aufruf | Ressourcenbasiert |
| **Skalierbarkeit** | Manuell | Automatisch | Extrem elastisch | Automatisch |
| **Wartbarkeit** | Aufwendig | Einfach | Sehr einfach | Einfach |

---
