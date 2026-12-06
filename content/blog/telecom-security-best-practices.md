---
title: "Telecom Security in Practice: MBSS Hardening for OSS and Core Platforms"
description: "Practical lessons from hardening multi-vendor OSS and core platforms against operator security baselines — and why process matters as much as configuration."
date: 2026-09-24
category: "Telecom Security"
tags: ["Telecom Security", "MBSS", "RBAC", "Vulnerability Management", "GDPR", "OSS"]
featured: false
---

European operators increasingly expect every platform in their network — not only the core, but also OSS, monitoring and charging systems — to comply with a **Minimum Baseline Security Standard (MBSS)**. Having led MBSS hardening for OSS service assurance platforms across several European operators, I have found that compliance is achieved through process far more than through any single configuration change.

## What an MBSS baseline covers

Each operator writes its own baseline, but the structure is similar:

- **Operating system hardening** — services, kernel parameters, file permissions, logging, time synchronisation.
- **Application hardening** — default accounts removed, secure protocols only, session timeouts, secure configuration of databases and middleware.
- **Network hardening** — exposed ports minimised, management traffic separated, TLS everywhere it can be.
- **Identity and access** — named accounts, least privilege, privileged-access control and audit trails.
- **Vulnerability and patch management** — defined timelines by severity.

## Lesson 1: Start with an honest gap assessment

Before changing anything, assess every node against the baseline and record the result per control. This gives the operator a transparent starting point and lets you prioritise by risk instead of by convenience. On one programme, this structured approach — assess, remediate, re-verify — contributed to a **30% reduction in identified vulnerabilities**.

## Lesson 2: Access control is the highest-value control

Most incidents in operations environments are not sophisticated attacks; they are excessive or shared privileges. Implementing **role-based access control (RBAC)** and securing the human–machine interface (HMI) for privileged access delivers more risk reduction than almost any other single measure:

- Separate roles for viewing, operating and administering.
- No shared root or admin accounts; every action attributable to a person.
- Privileged sessions logged and reviewable.

## Lesson 3: Hardening must survive the next upgrade

A hardened system that loses its settings at the next software release is a compliance finding waiting to happen. Treat the baseline as code:

- Capture hardening steps in automation (Ansible playbooks work well).
- Re-run compliance checks after every upgrade and patch.
- Include security verification in the release-readiness checklist.

## Lesson 4: Patching needs an operational rhythm

Vulnerability management fails when it is ad hoc. Agree with the operator on severity-based timelines, run patching through normal change management with tested MOPs, and report status in the regular service review — next to availability and SLA performance.

## Lesson 5: Monitoring data is personal data

Service assurance platforms see subscriber identifiers, session data and sometimes location. Under **GDPR**, that makes them sensitive systems. Data minimisation, retention limits, masking in user interfaces and strict access to raw records are part of the security design, not an afterthought.

## The operating model

| Practice | Why it matters |
|---|---|
| Baseline gap assessment | Transparent, risk-based starting point |
| RBAC and privileged-access control | Removes the most common cause of incidents |
| Hardening as code | Compliance survives upgrades |
| Severity-based patch SLAs | Predictable vulnerability closure |
| GDPR-aware data handling | Legal and reputational protection |
| Security in governance reviews | Keeps security visible to the customer |

## Closing thought

Telecom security is no longer the job of a separate team at the edge of the network. Every platform that touches the core carries part of the risk. The teams that operate those platforms day to day are best placed to make them secure — provided security is built into how they work, not added after an audit.
