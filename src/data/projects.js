export const mansionProject = {
  id: "mansion-automation",
  title: "Mansion Vendor Automation",
  tag: "Featured Project",
  badge: "Production Automation",
  summary: "A fault-tolerant browser automation platform engineered to monitor, poll, and process authenticated vendor order workflows 24/7 in an isolated Linux container.",
  technologies: [
    "Node.js",
    "Selenium WebDriver",
    "Chromium",
    "Docker",
    "Docker Compose",
    "Linux (Ubuntu)",
    "Xvfb",
    "Bash/Shell"
  ],
  architectureSteps: [
    { name: "Vendor Portal", desc: "Target authenticated web application requiring continuous session maintenance.", role: "External Target" },
    { name: "Selenium WebDriver", desc: "Drives programmatic interactions, element queries, and DOM observation.", role: "Driver Layer" },
    { name: "Chromium Engine", desc: "Executes JavaScript rendering engine within virtual X11 display.", role: "Browser Core" },
    { name: "Mansion Node.js Bot", desc: "Core orchestrator managing state machine, polling, login renewal, and diagnostics.", role: "Automation Engine" },
    { name: "Docker Container", desc: "Isolated runtime packing Node, Chromium, drivers, and process supervisor.", role: "Containerization" },
    { name: "Linux + Xvfb", desc: "Virtual framebuffer enabling visible browser rendering without physical display hardware.", role: "Host OS & Display" }
  ],
  metrics: [
    { label: "Polling Interval", value: "5 Seconds", note: "Real-time order detection" },
    { label: "Session Recycling", value: "20 Minutes", note: "Prevents memory bloat & stale state" },
    { label: "Display Mode", value: "Xvfb Virtual Screen", note: "Visible browser execution in headless Linux" },
    { label: "Failover Mechanism", value: "Auto Re-auth", note: "Detects login redirect & self-heals" }
  ],
  capabilities: [
    {
      title: "Self-Healing Authentication & Session Recovery",
      desc: "Continuously monitors session health. If the vendor portal expires tokens or redirects to the login screen, the engine triggers an automated re-authentication sequence without manual intervention."
    },
    {
      title: "Table/Grid vs. DOM Render Diagnostics",
      desc: "Solves the critical production issue where an HTML table element exists in the DOM but order rows have not finished rendering. Employs explicit condition polling and record validation."
    },
    {
      title: "Multi-Tier Troubleshooting Pipeline",
      desc: "Captures instant current URL, DOM snapshots, browser console error logs, network traffic indicators, and resource utilization when anomalies occur, enabling rapid triage."
    },
    {
      title: "Production Dockerization with Xvfb",
      desc: "Packaged inside a multi-process Docker container running Xvfb (X Virtual Framebuffer) so Chromium executes in full visual mode rather than headless mode, bypassing anti-bot botches."
    }
  ],
  sanitizedLogs: [
    { time: "09:14:02.110", level: "INFO", text: "[Supervisor] Starting Mansion Node.js engine in container worker-01" },
    { time: "09:14:02.450", level: "INFO", text: "[Display] Initializing Xvfb on :99 (1920x1080x24)" },
    { time: "09:14:03.201", level: "INFO", text: "[Driver] Chromium 128.0 launched with flags: --no-sandbox --disable-dev-shm-usage" },
    { time: "09:14:04.912", level: "INFO", text: "[Auth] Navigating to vendor portal. Validating session cookie..." },
    { time: "09:14:05.340", level: "SUCCESS", text: "[Auth] Session authenticated successfully. Redirecting to /orders/live" },
    { time: "09:14:06.010", level: "POLL", text: "[Polling] Cycle #1402: Grid validated. 0 pending orders. Next poll in 5s." },
    { time: "09:14:11.025", level: "POLL", text: "[Polling] Cycle #1403: 1 new order detected [ID: ORD-***-942]. Triggering ingestion..." },
    { time: "09:14:11.890", level: "SUCCESS", text: "[OrderProcessor] Ingestion acknowledged for ORD-***-942. Status: PROCESSED." },
    { time: "09:34:00.000", level: "LIFECYCLE", text: "[Recycle] 20m threshold reached. Gracefully recycling Chromium session to prevent memory leak." },
    { time: "09:34:02.120", level: "SUCCESS", text: "[Recycle] Fresh session established. Polling resumed without downtime." }
  ]
};

export const supportingProjects = [
  {
    id: "spring-boot-cicd",
    title: "Spring Boot CI/CD Pipeline",
    badge: "CI/CD & Containers",
    technologies: ["Spring Boot", "Docker", "Jenkins", "Git"],
    summary: "Built and deployed a production-style Spring Boot application using Jenkins CI/CD pipeline automation and Docker containerization.",
    highlights: [
      "Configured declarative Jenkinsfile with automated compile, unit tests, and artifact packaging.",
      "Engineered automated Docker build stage producing versioned container images.",
      "Set up automated webhook triggers for instant build on Git push events."
    ],
    github: "https://github.com"
  },
  {
    id: "aws-s3-automation",
    title: "AWS S3 Backup & Sync Automation",
    badge: "Cloud & Automation",
    technologies: ["Bash", "AWS S3", "AWS CLI", "Cron", "Linux"],
    summary: "Created automated shell script automation for scheduled, fault-tolerant backups and synchronization to AWS S3 storage buckets.",
    highlights: [
      "Wrote POSIX-compliant Bash scripts with parameter validation, error trapping, and log rotation.",
      "Implemented MD5 checksum validation to prevent duplicate data transfers and reduce AWS egress cost.",
      "Integrated systemd/cron schedule with automated email alerting upon script failure."
    ],
    github: "https://github.com"
  },
  {
    id: "terraform-dynamodb",
    title: "Terraform AWS Infrastructure",
    badge: "Infrastructure as Code",
    technologies: ["Terraform", "AWS DynamoDB", "AWS IAM", "HCL"],
    summary: "Managed cloud infrastructure provisioning declaratively using Terraform to deploy and configure scalable AWS DynamoDB tables.",
    highlights: [
      "Authored clean modular Terraform configurations with variable definitions and state locking.",
      "Configured autoscaling policies for read/write capacity units based on traffic patterns.",
      "Assigned fine-grained IAM access roles adhering to the principle of least privilege."
    ],
    github: "https://github.com"
  },
  {
    id: "docker-portfolio",
    title: "Containerized Portfolio Architecture",
    badge: "Containerization",
    technologies: ["Docker", "Docker Compose", "Nginx", "Alpine Linux"],
    summary: "Designed a secure, multi-stage Docker build for deploying personal web applications on high-performance Alpine Nginx.",
    highlights: [
      "Multi-stage Dockerfile separating Node build environment from ultra-lightweight Alpine runtime.",
      "Applied custom Nginx security headers: Content-Security-Policy, HSTS, X-Frame-Options.",
      "Optimized production image size to under 25MB for rapid container startup and zero bloat."
    ],
    github: "https://github.com"
  },
  {
    id: "kubernetes-deployment",
    title: "Kubernetes Cluster Deployment",
    badge: "Orchestration",
    technologies: ["Kubernetes", "Pods", "Deployments", "Services"],
    summary: "Configured resilient Kubernetes manifests for orchestrating containerized microservices across cluster nodes.",
    highlights: [
      "Defined declarative Pod specs, ReplicaSets, and Deployments with zero-downtime rolling updates.",
      "Configured ClusterIP Services and Ingress routing for secure traffic distribution.",
      "Implemented container resource requests, memory limits, and HTTP readiness/liveness probes."
    ],
    github: "https://github.com"
  }
];
