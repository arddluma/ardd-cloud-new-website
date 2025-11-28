export const blogPosts = [
  {
    id: "1",
    slug: "visualizing-aws-waf-rules",
    title: "Visualizing AWS WAF Rules",
    excerpt: "A deep dive into visualizing and understanding AWS WAF rules for better security management.",
    date: "2024",
    tags: ["AWS", "Security", "WAF"],
    content: `
## Introduction

AWS WAF (Web Application Firewall) is a powerful tool for protecting your web applications from common exploits. However, as your rule sets grow, understanding and managing them becomes increasingly complex.

## The Challenge

When you have dozens of rules across multiple web ACLs, it becomes difficult to:
- Understand the order of rule evaluation
- Identify overlapping or conflicting rules
- Debug why certain requests are being blocked or allowed

## Visualization Approach

By creating visual representations of your WAF rules, you can:

1. **See the flow** - Understand how requests traverse through your rules
2. **Identify gaps** - Spot missing protections in your security posture
3. **Optimize performance** - Reorder rules for better efficiency

## Implementation

Using tools like GraphViz or D3.js, you can parse your WAF configuration and generate interactive diagrams that show:

- Rule groups and their priorities
- Conditions and their relationships
- Action outcomes (ALLOW, BLOCK, COUNT)

## Conclusion

Visualization transforms complex WAF configurations into understandable security architecture, making it easier to maintain and improve your web application security.
    `,
  },
  {
    id: "2",
    slug: "devsecops-best-practices",
    title: "DevSecOps Best Practices",
    excerpt: "Essential security practices for modern DevOps pipelines and infrastructure.",
    date: "2024",
    tags: ["DevSecOps", "CI/CD"],
    content: `
## Shifting Security Left

DevSecOps is about integrating security into every stage of the software development lifecycle, not as an afterthought but as a fundamental practice.

## Key Practices

### 1. Automated Security Testing

Integrate security tools directly into your CI/CD pipeline:
- SAST (Static Application Security Testing)
- DAST (Dynamic Application Security Testing)
- SCA (Software Composition Analysis)

### 2. Infrastructure as Code Security

Scan your Terraform, CloudFormation, and Kubernetes manifests for:
- Misconfigurations
- Compliance violations
- Security best practices

### 3. Secret Management

Never commit secrets to version control:
- Use vault solutions (HashiCorp Vault, AWS Secrets Manager)
- Implement secret rotation
- Audit secret access

### 4. Container Security

Secure your container supply chain:
- Scan base images for vulnerabilities
- Sign and verify images
- Implement runtime security

## Culture Matters

Tools alone won't make you secure. Foster a security-first culture where everyone takes ownership of security.
    `,
  },
  {
    id: "3",
    slug: "web3-security-fundamentals",
    title: "Web3 Security Fundamentals",
    excerpt: "Understanding security considerations in decentralized applications and smart contracts.",
    date: "2024",
    tags: ["Web3", "Blockchain", "Security"],
    content: `
## The Immutable Challenge

In Web3, code is law. Once deployed, smart contracts cannot be easily modified, making security absolutely critical before deployment.

## Common Vulnerabilities

### Reentrancy Attacks

The infamous DAO hack exploited reentrancy. Always:
- Use checks-effects-interactions pattern
- Implement reentrancy guards
- Consider using OpenZeppelin's ReentrancyGuard

### Integer Overflow/Underflow

Before Solidity 0.8.0, arithmetic operations could silently overflow:
- Use SafeMath library for older versions
- Upgrade to Solidity 0.8+ when possible

### Access Control Issues

Improperly implemented access controls can lead to:
- Unauthorized fund withdrawals
- Contract ownership takeover
- Function manipulation

## Security Practices

1. **Audit everything** - Multiple independent audits before mainnet
2. **Bug bounties** - Incentivize white hat hackers
3. **Formal verification** - Mathematical proof of correctness
4. **Upgradeable patterns** - Plan for emergency fixes

## Tools

- Slither for static analysis
- Mythril for security analysis
- Echidna for fuzzing
    `,
  },
  {
    id: "4",
    slug: "cloud-infrastructure-security",
    title: "Cloud Infrastructure Security",
    excerpt: "Securing cloud-native applications and infrastructure at scale.",
    date: "2024",
    tags: ["Cloud", "Infrastructure"],
    content: `
## Zero Trust Architecture

The perimeter is dead. In cloud-native environments, assume breach and verify everything.

## Core Principles

### Identity is the New Perimeter

- Implement strong IAM policies
- Use temporary credentials (STS, workload identity)
- Enable MFA everywhere

### Least Privilege Access

- Grant minimum necessary permissions
- Regular access reviews
- Just-in-time access for sensitive operations

### Network Segmentation

- VPC isolation
- Security groups and NACLs
- Service mesh for east-west traffic

## Monitoring & Detection

### Cloud-Native Security Tools

- AWS GuardDuty / Azure Sentinel / GCP Security Command Center
- CloudTrail / Activity Log / Audit Logs
- Config Rules / Policy / Organization Policies

### Custom Detection

Build detection for your specific threat model:
- Unusual API calls
- Privilege escalation attempts
- Data exfiltration patterns

## Automation

Security at scale requires automation:
- Auto-remediation of misconfigurations
- Automated incident response
- Continuous compliance validation
    `,
  },
]

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllPosts() {
  return blogPosts
}
