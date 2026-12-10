<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=34&duration=2800&pause=900&color=16C7B7&center=true&vCenter=true&width=850&lines=THAAYMADI;Smart+Pregnancy+Care+%26+Monitoring;Technology+with+Care+for+Mother+and+Baby" alt="THAAYMADI animated title" />

<p><strong>A connected digital pregnancy-care concept bringing wearable sensing, health-record management and mother–doctor access into one platform.</strong></p>

<p>
  <a href="https://www.thaaymadi.site/"><img src="https://img.shields.io/badge/Official_Website-Visit-16C7B7?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
  <img src="https://img.shields.io/badge/Project-THAAYMADI-142D4E?style=for-the-badge">
  <img src="https://img.shields.io/badge/Focus-Women's_Health-EA7A9A?style=for-the-badge">
  <img src="https://img.shields.io/badge/Status-Development-667085?style=for-the-badge">
</p>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:102A43,50:087E8B,100:16C7B7&height=4&section=header" width="100%">

</div>

## ✨ About THAAYMADI

**THAAYMADI (தாய்மடி)** is a technology-focused pregnancy-care and monitoring platform concept designed to support expectant mothers and their assigned healthcare professionals through connected digital tools.

The platform brings together a web experience, a planned wearable device, pregnancy information, health-record organisation and mother–doctor access.

> **Important:** THAAYMADI is a developing project concept, not a replacement for professional medical care or a clinically validated diagnostic device.

## 🌐 Explore the Platform

| Experience | Description |
|---|---|
| Official Website | Project overview, purpose and platform information |
| Web Application | Digital pregnancy-care experience and planned user workflows |

**Official Website:** https://www.thaaymadi.site/

## 🚀 Core Platform Areas

- **Mother Dashboard** — Pregnancy-related information and monitoring views.
- **Doctor Access** — Assigned healthcare professional access.
- **Health Records** — Organise uploaded medical documents.
- **Pregnancy Journey** — Week-by-week educational information.
- **Monitoring Interface** — Display supported readings and labelled demo data.
- **Notifications & SOS Concept** — Planned alert workflows.
- **Language Support** — English, Tamil, Malayalam, Hindi, Telugu and Kannada.

## ⌚ Wearable Device Concept

The planned wearable prototype uses an ESP32 development board and sensors.

| Component | Intended Role |
|---|---|
| ESP32 | Main processing and connectivity |
| Bluetooth | Data transfer |
| MAX30102 | Experimental optical pulse sensing |
| DS18B20 | Contact-point temperature sensing |
| FSR Sensor | Local contact-force detection |
| MPU6050 | Movement and orientation detection |
| OLED Display | Device information |
| Vibration Motor | Notification feedback |
| Rechargeable Battery | Portable power |
| PCB and Enclosure | Hardware integration |

### Sensor Capability Notes

- MAX30102 is not a fetal-heart-rate measurement device.
- DS18B20 measures contact-point temperature.
- FSR detects local applied force, not uterine contractions.
- MPU6050 tracks device movement, not fetal movement.
- The listed components do not provide validated blood pressure, glucose or fetal-health measurements.

## 🔄 Platform Workflow

```mermaid
flowchart TD
    A[Mother uses THAAYMADI] --> B[Web Application]
    B --> C[Records and Monitoring Views]
    D[Wearable Prototype] --> E[Supported Sensor Readings]
    E --> F[Bluetooth Data Transfer]
    F --> B
    B --> G[Information Shared with Doctor]
    G --> H[Professional Clinical Review]
```

## Cloud Upgrade and Release Status

The workspace now contains consent-controlled cloud accounts, assignment workflows, appointments, medication reminders, private records, and verified emergency resources. The legacy browser sandbox remains isolated and synthetic-only.

This is a release candidate, not a clinically approved production deployment. Build execution, populated multi-user access tests, browser/PDF evidence and owner approval are still required.

- [Implementation, migrations, configuration, observed tests, limitations and Vercel steps](docs/UPGRADE_REPORT.md)
- Frontend/type/banner/simulation checks: `node tests/verify.mjs`
- Populated staging access checks: `node tests/rls-staging.mjs`
- Read-only database checks: `supabase/tests/security_smoke.sql`

Do not commit test passwords or private backend keys. Do not advertise permanent cloud demo credentials or background notification delivery before their separate configuration and testing.
