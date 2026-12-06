# Cibin Paulraj Roselet — DevOps & Cloud Infrastructure Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-cibin--portfolio.vercel.app-10b981?style=for-the-badge&logo=vercel)](https://cibin-portfolio.vercel.app)

[![SRS Compliant](https://img.shields.io/badge/SRS-v1.1%20Compliant-10b981.svg)](#)
[![Docker](https://img.shields.io/badge/Docker-Multi--Stage-blue.svg)](#)
[![Nginx](https://img.shields.io/badge/Nginx-Alpine%20Hardened-06b6d4.svg)](#)
[![Jenkins](https://img.shields.io/badge/CI%2FCD-Jenkins%20Declarative-red.svg)](#)
[![Security](https://img.shields.io/badge/Security-Zero%20Secrets%20Leaked-brightgreen.svg)](#)

> **Owner:** Cibin Paulraj Roselet  
> **Title:** DevOps Engineer | Cloud Infrastructure Engineer  
> **Focus:** Cloud Infrastructure, Automation, Containerization, CI/CD, and Production Reliability  
> **Live Site:** [https://cibin-portfolio.vercel.app](https://cibin-portfolio.vercel.app)

---

## 1. Project Overview

This repository contains the source code, container configurations, CI/CD pipelines, and infrastructure specifications for **Cibin Paulraj Roselet's** professional portfolio website.

Designed specifically for hiring managers, technical interviewers, and cloud recruiters, this project illustrates over 7 years of deep enterprise IT administration transitioning into modern cloud automation and DevOps engineering.

### Live Architecture Highlights
- **Ultra-Fast & Lightweight:** Built using React + Vite + custom terminal-inspired CSS design system (zero heavy JavaScript overhead).
- **Featured Case Study:** Comprehensive breakdown of the **Mansion Vendor Automation** bot (Node.js, Selenium, Chromium, Docker, Linux, Xvfb).
- **Hardened Production Nginx:** Alpine container with Content Security Policy, X-Frame-Options, Gzip, and sub-25MB footprint.
- **Automated CI/CD:** 9-stage declarative `Jenkinsfile` with automated linting, security scans, Docker image builds, and automated rollbacks.

---

## 2. Repository Structure

```text
cibin-portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Responsive header with theme toggle & CV modal trigger
│   │   ├── Hero.jsx            # Value proposition, availability pill, metrics ribbon
│   │   ├── About.jsx           # 7+ years background narrative & core philosophies
│   │   ├── Skills.jsx          # Categorized technical toolset with interactive filter
│   │   ├── Experience.jsx      # Interactive timeline (5 roles from 2018 to 2025)
│   │   ├── FeaturedMansion.jsx # Primary showcase: Mansion Automation flow & terminal logs
│   │   ├── MansionModal.jsx    # Technical deep-dive modal (Architecture, Reliability, DOM triage)
│   │   ├── Projects.jsx        # DevOps cards (Spring Boot, S3, Terraform, Docker, K8s)
│   │   ├── Certifications.jsx  # Technical credentials & IT foundation
│   │   ├── Contact.jsx         # Click-to-copy email, direct LinkedIn/GitHub, message form
│   │   ├── ResumeModal.jsx     # Printable & viewable full CV
│   │   └── Footer.jsx          # Compliance status, quick navigation, scroll to top
│   ├── data/
│   │   ├── profile.js          # Centralized bio & metrics data
│   │   ├── skills.js           # Grouped skills matching SRS Section 6
│   │   ├── experience.js       # Career history data matching SRS Section 7
│   │   └── projects.js         # Project specifications & simulated diagnostic feeds
│   ├── App.jsx                 # Application controller & state management
│   ├── main.jsx                # React root mount
│   └── index.css               # Clean, high-contrast terminal design system (Dark & Light)
├── public/
│   ├── favicon.svg             # Terminal DevOps SVG favicon
│   └── robots.txt              # Standard web crawler directives
├── nginx/
│   └── nginx.conf              # Hardened Nginx configuration with security headers & healthcheck
├── tests/
│   └── security-audit.test.js  # Automated secret scanner & schema integrity test
├── Dockerfile                  # Multi-stage production container build
├── docker-compose.yml          # Container orchestration with health check and memory limits
├── Jenkinsfile                 # 9-stage declarative CI/CD pipeline
├── .gitignore                  # Strict security exclusion per SRS Section 10.3
├── package.json                # Project dependencies & build scripts
└── README.md                   # Complete documentation
```

---

## 3. Featured Project: Mansion Vendor Automation

The **Mansion Automation** project is the primary engineering highlight demonstrating an end-to-end autonomous order-monitoring bot in production.

```text
Vendor Portal ──▶ Selenium WebDriver ──▶ Chromium ──▶ Mansion Bot ──▶ Docker Container ──▶ Linux + Xvfb
```

### Key Engineering Features
1. **Virtual Framebuffer (Xvfb):** Runs Chromium inside an isolated in-memory X11 server on Linux, bypassing anti-bot headless heuristics.
2. **5-Second Polling Loop:** Rapid order state detection and instant acknowledgement.
3. **20-Minute Scheduled Session Recycling:** Completely clears memory leaks and stale browser processes without dropping active state.
4. **Self-Healing Authentication:** Detects server-side session timeouts and redirect mutations, triggering automated re-login.
5. **DOM Render Verification:** Triages table skeleton loading vs. actual rendered row data, eliminating false-positive empty queries.

---

## 4. Security Principle & Compliance (SRS Section 10 & 20)

> *"The portfolio should demonstrate your engineering skills without becoming part of your production infrastructure."*

- **Zero Secret Exposure:** No passwords, access tokens, `.env` files, or SSH keys exist in this codebase.
- **Sanitized Case Studies:** All Mansion order identifiers (`ORD-***-942`) and URLs are redacted.
- **Automated Security Scanner:** Running `npm test` triggers an automated regex scan ensuring no sensitive patterns or prohibited files are ever committed.

---

## 5. Local Quickstart

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation & Run
```powershell
# 1. Clone repository
git clone https://github.com/cibinpaulraj/portfolio.git
cd cibin-portfolio

# 2. Install dependencies
npm install

# 3. Run automated security & integrity audit
npm test

# 4. Start local development server
npm run dev
```

Visit `http://localhost:3000` in your web browser.

---

## 6. Docker & Container Deployment

### Build & Run via Docker Compose
```powershell
# Build and start container in detached mode
docker compose up -d --build

# Verify container status and health check
docker ps

# Inspect logs
docker compose logs -f
```

Access the application at `http://localhost`.

### Multi-Stage Dockerfile Verification
```powershell
docker build -t cibin-devops-portfolio:latest .
docker run -d -p 80:80 --name cibin-portfolio cibin-devops-portfolio:latest
curl http://localhost/health
# Output: healthy
```

---

## 7. CI/CD Pipeline (Jenkins)

The included `Jenkinsfile` automates the entire delivery lifecycle across 9 distinct stages:
1. **Checkout Source:** Pulls latest branch commit from GitHub.
2. **Install Dependencies:** Clean install of packages.
3. **Test & Validate:** Runs unit tests and data integrity validations.
4. **Security Checks:** Executes `tests/security-audit.test.js` to prevent credential leaks.
5. **Build Application:** Compiles Vite production bundle into `/dist`.
6. **Docker Image Build:** Builds tagged and latest Alpine Nginx container.
7. **Deploy Container:** Restarts container with least-privilege options.
8. **Health Verification:** Polls `/health` endpoint for HTTP 200 status.
9. **Rollback & Post:** Automatically falls back to previous stable image if health check fails.

---

## 8. Author & Contact

**Cibin Paulraj Roselet**  
- **Phone:** [+91 84890 73889](tel:+918489073889)
- **Email:** [cibinrg09@gmail.com](mailto:cibinrg09@gmail.com)  
- **LinkedIn:** [linkedin.com](https://linkedin.com)  
- **GitHub:** [github.com](https://github.com)  
- **Location:** India (Open to Relocation & Remote Roles)
"# Portfolio-for-Devops_current" 
