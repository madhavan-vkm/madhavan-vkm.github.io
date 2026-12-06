---
title: "From GGSN to UPF: Two Decades of Packet Core Evolution"
description: "A practitioner's view of how the mobile packet core moved from GPRS nodes to cloud-native 5G Core — and which lessons still matter."
date: 2026-10-30
category: "Core Network Architecture"
tags: ["Packet Core", "GGSN", "EPC", "5G Core", "CUPS", "Geo-redundancy"]
featured: false
---

I started my career on circuit-switched core platforms and moved into packet core at a time when the GGSN was a single, monolithic box that did almost everything. Today, the same functions are distributed across cloud-native network functions. The architecture changed dramatically; many operational lessons did not.

## The GPRS and 3G era: one box, many jobs

In 2G/3G packet core, the **SGSN** handled mobility and the **GGSN** was the gateway to the internet. The GGSN allocated IP addresses from APN pools, enforced basic policy and generated charging data. When the GGSN was down, data was down.

Planning was dominated by a few hard numbers: PDP context capacity, throughput per chassis and APN design. Getting the APN and IP-pool design right early saved years of pain later.

## 4G EPC: separating policy and charging

LTE introduced the Evolved Packet Core — MME, SGW and PGW — together with a much richer **policy and charging** architecture:

- **PCRF** decided policy and pushed it to the PCEF over **Gx**.
- **OCS** controlled credit in real time over **Gy**.
- **DPI** made application-aware policy possible.

For an MVNO, this was the moment packet core became a commercial tool. Launching LTE and HSPA+ for a European MVNO meant designing APNs, IP pools and PCRF rules that let the business sell differentiated bundles — and then proving that charging matched policy on every session.

## Geo-redundancy stopped being optional

As data became the main revenue stream, redundancy moved from "nice to have" to a board-level topic. Deploying gateways in a second geography and designing for geo-redundancy taught me three things:

1. **Failover must be tested, not assumed.** A redundancy design that has never been exercised is a hypothesis.
2. **State is the hard part.** Moving sessions is easy on a slide and difficult in a live network.
3. **Interconnect matters.** GRX/IPX partners, DNS and routing all need to be part of the failover plan.

## CUPS: the bridge to 5G

Control and User Plane Separation (CUPS) split the gateway into control and user-plane functions. User planes could now move closer to the edge while control remained centralised. This is the architectural idea that 5G Core takes to its conclusion.

## 5G Core: service-based and cloud-native

In 5G Standalone, the core is a set of network functions — AMF, SMF, UPF, PCF, CHF, UDM, NRF — communicating over a **Service-Based Architecture** using HTTP/2 APIs. The functions run as microservices on cloud infrastructure.

What genuinely changes for operations:

- **Observability is harder.** Interfaces are APIs, not dedicated signalling links, so assurance needs new probes and telemetry.
- **Lifecycle is continuous.** Upgrades become frequent, automated rollouts rather than annual maintenance windows.
- **Security surface grows.** Every API and every container image is something to harden and patch.

## What has not changed

Across GGSN, PGW and UPF, the fundamentals hold:

- Careful **capacity forecasting**.
- Clear **policy-to-charging alignment** to protect revenue.
- **Methods of procedure** for every change, written so that someone else can execute them at 3 a.m.
- **End-to-end visibility** of the subscriber experience.

The packet core has moved from hardware to software and from boxes to services. The discipline needed to run it reliably is the same — and engineers who have operated all of its generations are well placed to guide the next one.
