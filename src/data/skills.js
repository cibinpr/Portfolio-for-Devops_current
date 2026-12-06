export const skillsData = [
  {
    category: "CI/CD & Automation",
    icon: "GitBranch",
    skills: [
      { name: "Jenkins", level: "Advanced", desc: "Declarative pipelines, multi-stage builds, webhook triggers" },
      { name: "Bash Scripting", level: "Advanced", desc: "Production automation, server bootstrap, batch workflows" },
      { name: "Shell Scripting", level: "Advanced", desc: "POSIX compliance, environment manipulation, cron orchestration" }
    ]
  },
  {
    category: "Containers & Orchestration",
    icon: "Boxes",
    skills: [
      { name: "Docker", level: "Advanced", desc: "Multi-stage builds, Alpine image hardening, layer optimization" },
      { name: "Docker Compose", level: "Advanced", desc: "Multi-service orchestration, volume mapping, network isolation" },
      { name: "Kubernetes", level: "Intermediate", desc: "Pods, Deployments, Cluster Services, ConfigMaps, Ingress" }
    ]
  },
  {
    category: "Infrastructure as Code",
    icon: "Cpu",
    skills: [
      { name: "Terraform", level: "Intermediate", desc: "State management, AWS resource provisioning, declarative configs" },
      { name: "Ansible", level: "Intermediate", desc: "Idempotent playbooks, node configuration, fleet management" }
    ]
  },
  {
    category: "Cloud (AWS)",
    icon: "Cloud",
    skills: [
      { name: "AWS EC2", level: "Advanced", desc: "Compute lifecycle, security groups, instance tuning, AMI builds" },
      { name: "AWS S3", level: "Advanced", desc: "Bucket lifecycle, IAM policies, automated backup & sync" },
      { name: "AWS IAM", level: "Intermediate", desc: "Least-privilege RBAC, cross-service roles, credential policies" },
      { name: "AWS VPC", level: "Intermediate", desc: "Subnetting, route tables, internet gateways, network ACLs" }
    ]
  },
  {
    category: "Operating Systems",
    icon: "Terminal",
    skills: [
      { name: "Linux (Ubuntu / CentOS)", level: "Advanced", desc: "Kernel tuning, systemd, permissions, process management, logs" },
      { name: "Windows Server", level: "Advanced", desc: "AD, GPO, registry hardening, PowerShell administration" }
    ]
  },
  {
    category: "Version Control & Collaboration",
    icon: "GitFork",
    skills: [
      { name: "Git", level: "Advanced", desc: "Branching strategies, interactive rebase, tag release workflows" },
      { name: "GitHub", level: "Advanced", desc: "Pull request reviews, GitHub Actions, release management" }
    ]
  },
  {
    category: "Networking & Production Systems",
    icon: "ShieldCheck",
    skills: [
      { name: "Networking (TCP/IP, DNS)", level: "Advanced", desc: "Routing, DNS records, SSL/TLS, port diagnostics, troubleshooting" },
      { name: "VPN & Remote Access", level: "Advanced", desc: "Secure tunnels, client VPN, endpoint configuration" },
      { name: "Active Directory / Okta / SSO", level: "Advanced", desc: "Identity governance, MFA policies, SAML/SSO integration" },
      { name: "Monitoring & Messaging", level: "Intermediate", desc: "System health checks, RabbitMQ queue monitoring, alert routing" },
      { name: "Jira / ITIL Practices", level: "Advanced", desc: "Incident & change management, SLA tracking, RCA documentation" }
    ]
  }
];
