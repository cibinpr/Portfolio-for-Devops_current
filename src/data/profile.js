import avatarImg from '../assets/profile.jpg';

export const profileData = {
  name: "Cibin Paulraj Roselet",
  shortName: "Cibin P.R",
  role: "DevOps Engineer | Cloud Infrastructure Engineer",
  avatar: avatarImg,
  status: "Available for Opportunities",
  tagline: "DevOps and IT professional focused on cloud infrastructure, automation, containerization, CI/CD, and reliable production systems.",
  about: {
    summary: `With over 7 years of deep, hands-on experience in enterprise IT support and systems administration across oil & gas, technology, and high-volume BPO environments, I have architected and supported resilient computing infrastructure.`,
    transition: `My career has naturally evolved into DevOps and Cloud Infrastructure Engineering—driven by a passion for eliminating toil through Bash/Shell scripting, automating delivery pipelines via Jenkins, provisioning reproducible cloud platforms with Terraform, and orchestrating container workloads using Docker and Kubernetes.`,
    philosophy: [
      {
        title: "Infrastructure as Code",
        description: "Declarative, version-controlled environments that eliminate configuration drift and human error."
      },
      {
        title: "Automated Reliability & CI/CD",
        description: "Zero-touch testing, automated container builds, and deterministic rollout strategies."
      },
      {
        title: "Security by Design",
        description: "Strict isolation, least-privilege IAM policies, sanitized logging, and zero credential leakage."
      },
      {
        title: "Production Observability",
        description: "Deep health probes, structured diagnostic logging, and proactive session recovery."
      }
    ]
  },
  metrics: [
    { label: "Production Support Experience", value: "7+ Years" },
    { label: "Core Focus", value: "Cloud & DevOps" },
    { label: "Container Orchestration", value: "Docker & K8s" },
    { label: "Infrastructure as Code", value: "Terraform" }
  ],
  contact: {
    phone: "+91 84890 73889",
    email: "cibinrg09@gmail.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    location: "India (Open to Remote / Relocation)"
  }
};
