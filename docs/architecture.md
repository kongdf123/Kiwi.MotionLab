Good. We’ll treat this as a real product kickoff rather than a tutorial.

Sprint 1 should produce a **running vertical slice**—not polished features. By the end, you should have:

* Monorepo running locally
* Professional project structure
* Login → Dashboard → Live Session flow
* Simulated sensor stream
* Realtime chart updates
* Shared design system
* Deployment-ready foundations

Duration: **~1 week**

Success criteria:

> Open browser → select athlete → start session → see live force data moving.

---

# Sprint 1 — Platform Foundation + Live Acquisition MVP

## Goal

Build the smallest believable version of:

```plaintext
Device
 ↓
Realtime Gateway
 ↓
Frontend Dashboard
```

No AI yet.

No analytics yet.

Only:

* architecture
* realtime
* UI shell
* simulated data

---

# 1. Monorepo Structure

Repository:

```plaintext
motionlab/
```

Structure:

```plaintext
motionlab/

apps/
│
├── web/
│
├── api/
│
└── simulator/

packages/
│
├── ui/
│
├── types/
│
├── sdk/
│
└── config/

infra/
│
├── docker/
│
└── scripts/

docs/

README.md
```

---

## Responsibilities

### apps/web

Frontend application.

Stack:

```plaintext
Vue 3
TS
Vite
Pinia
Vue Router
Tailwind v4
```

Responsibilities:

```plaintext
dashboard
live session
visualization
```

---

### apps/api

Backend gateway.

Stack:

```plaintext
NestJS

WebSocket

Postgres

Redis
```

Responsibilities:

```plaintext
sessions
realtime
auth
```

---

### apps/simulator

Sensor simulator.

Stack:

```plaintext
FastAPI

NumPy
```

Responsibilities:

```plaintext
fake force data
fake motion data
```

---

### packages/ui

Shared components.

```plaintext
MetricCard
Panel
ChartFrame
```

---

### packages/sdk

Frontend API abstraction.

```plaintext
auth
session
stream
```

---

# 2. Domain Boundaries

We establish bounded contexts now.

```plaintext
Identity

Athlete

Session

Measurement

Visualization
```

---

Entities:

```ts
Athlete
```

```ts
{
 id:string
 name:string
 sport:string
}
```

---

```ts
Session
```

```ts
{
 id:string
 athleteId:string
 status:string
}
```

---

```ts
Measurement
```

```ts
{
 timestamp:number
 force:number
}
```

---

# 3. Initial Screen Map

Only 3 pages.

---

## Login

Route:

```plaintext
/login
```

Simple.

UI:

```plaintext
Logo

Email

Password
```

---

## Dashboard

Route:

```plaintext
/dashboard
```

Layout:

```plaintext
┌────────────────────────┐
 Sidebar
├────────────────────────┤
 Athlete
 Session
 Device
 Reports
└────────────────────────┘
```

Main:

```plaintext
KPIs

Recent Sessions
```

---

## Live Session

Route:

```plaintext
/session/live
```

Primary screen.

Layout:

```plaintext
┌────────────────────────────────┐
 Athlete Header
├────────────────────────────────┤

 Force Chart

 Metric Cards

 Session Controls

 Stream Status

└────────────────────────────────┘
```

---

Desktop first:

```plaintext
1920×1080
```

---

# 4. Realtime Flow

Architecture:

```plaintext
Simulator

↓

WS

↓

API

↓

Frontend
```

Message:

```json
{
 "timestamp":100,
 "force":923
}
```

Update:

```plaintext
10 FPS
```

Flow:

```plaintext
Connect

↓

Subscribe

↓

Render
```

---

# 5. API Contract (Freeze Early)

REST

### Start Session

```http
POST /sessions
```

Response:

```json
{
 "id":"S001"
}
```

---

### Get Athlete

```http
GET /athletes
```

---

WS

### Subscribe

```json
{
 "event":"session:start"
}
```

---

### Stream

```json
{
 "event":"measurement"
}
```

Payload:

```json
{
 "force":945,
 "timestamp":123
}
```

---

# 6. UI Design System (v0)

Spacing:

```plaintext
4
8
12
16
24
32
```

Radius:

```plaintext
12
```

Typography:

```plaintext
Display 48
Title 20
Body 14
```

Cards:

```plaintext
Surface
Elevation
Border
```

Components:

---

MetricCard

```plaintext
Jump Force

928 N
```

---

ChartPanel

```plaintext
Title

Toolbar

Chart
```

---

StatusChip

```plaintext
LIVE
```

---

# 7. Sprint Deliverables

At Sprint end:

### Repo

```plaintext
pnpm install

pnpm dev
```

Runs all apps.

---

Dashboard:

```plaintext
✓ login

✓ sidebar

✓ session page
```

---

Realtime:

```plaintext
✓ websocket

✓ stream chart
```

---

Infra:

```plaintext
✓ docker
```

---

# 8. Definition of Done

You can record a 30-second demo:

```plaintext
Open app

↓

Login

↓

Open session

↓

Start acquisition

↓

Live chart updates
```

If that works, Sprint 1 succeeds.

---

### Immediate next action

Start with **Task 1: repository initialization and workspace setup**.

Before implementation, choose:

**A. Vue + NestJS + FastAPI + pnpm + Turborepo** *(my recommendation for this project)*

or

**B. Nuxt + Node + Python + Nx**

I recommend A because it better matches industrial platform architecture and your earlier Vite discussions.
