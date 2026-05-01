# Task 1: Cloud-Grundlagen

## Überblick
Dieses Modul umfasst die grundlegende Einrichtung der Google Cloud Platform (GCP) Arbeitsumgebung.

## Schritte zur Einrichtung
1. **Google-Account & Projekt:**
   - Erstellen eines Google Cloud Accounts.
   - Erstellen des Projekts in der [Google Cloud Console](https://console.cloud.google.com/).
   - Aktivieren der Abrechnung (Billing) für das Projekt.
   ![alt text](image.png)
2. **gcloud CLI Installation:**
   - Installiere die Google Cloud SDK auf Ihrem lokalen Rechner mit [Diesem Link](https://docs.cloud.google.com/sdk/docs/install-sdk).
     - (Installation auf ArchLinux mit AUR kompliziert, nicht empfohlen)
   - Initialisieren Sie die CLI mit:
     ```bash
     gcloud init
     ```
   - Setup:
     - Login
     - Projektauswahl
       - Name steht nicht, nur Proj. ID
     - Standardregion auswahl

3. **IAM & Dienstkonten:**
   - Überprüfen Sie die IAM-Rollen in der Console.
   - Erstellen Sie bei Bedarf Dienstkonten für automatisierte Zugriffe mit dem Prinzip der minimalen Rechtevergabe.
     - `gcloud iam service-accounts create`
   ![alt text](image-1.png)
   ![alt text](image-2.png)

4. **Kostenkontrolle:**
   - Einrichten von Budget-Benachrichtigungen in der Billing-Sektion der Console, um unerwartete Kosten zu vermeiden.