---
source: https://learn.microsoft.com/compliance/assurance/assurance-sim-preparation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y6HQQTj0PHg+qt55B0YwNfRzxYk="
last_modified: Sat, 05 Dec 2026 08:23:11 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-sim-preparation
sha256: c0bd4d45d1809a459937650ee6beff5808e8f2d30c7cb4ecc4545e76f08cf080
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft security incident management: Preparation - Microsoft Service Assurance

## Training and background checks

Each employee working on Microsoft online services receives training about security incidents and response procedures that fit their role. Every Microsoft employee gets training when they join and annual refresher training every year after that. The training gives employees a basic understanding of Microsoft's approach to security so that when they finish training, all employees understand:

- The definition of a security incident
- The responsibility of all employees to report security incidents
- How to escalate a potential security incident to the right Microsoft security response team
- How Microsoft security incident response teams respond to security incidents
- Special concerns about privacy, especially customer privacy
- Where to find more information about security and privacy, and escalation contacts
- Any other relevant security areas (as needed)

The right employees get refresher training on security every year. The annual refresher training focuses on:

- Any changes made to the standard operating procedures in the previous year
- The responsibility of everyone to report security incidents, and how to do so
- Where to find more information about security and privacy, and escalation contacts
- Any other security focus areas that might be relevant each year

Each employee working on Microsoft online services goes through a thorough background check that includes the candidate's education, employment, criminal history, and other specific information according to United States regulations like the Health Insurance Portability and Accountability Act (HIPAA), International Traffic in Arms Regulations (ITAR), Federal Risk and Authorization Management Program (FedRAMP), and others.

Background checks are required for all employees working within Microsoft engineering. Some Microsoft online service environments and operator roles might also need full fingerprinting, citizenship requirements, government clearance requirements, and other stricter controls. Some service teams and roles might go through specialized security training as needed. Security team members get specialized training and conference participation that relates directly to security. This training varies by the needs of the team and employee, but includes things like industry conferences, internal Microsoft Security conferences, and external training courses through well-known security training vendors in the industry. We also publish dedicated security training articles throughout the year for the security community across Microsoft and specialized to Microsoft online services regularly.

## Penetration testing and assessment

Microsoft works with various industry bodies and security experts to understand new threats and evolving trends. Microsoft continuously assesses its own systems for vulnerabilities, and contracts with various independent, external experts who do the same.

The tests Microsoft carries out for service hardening within Microsoft online services fall into four general categories:

1. **Automated security testing:** Internal and external personnel regularly scan Microsoft online service environments based on Microsoft SDL practices, Open Web Application Security Project (OWASP) Top 10 risks, and emerging threats reported by different industry bodies.
2. **Vulnerability assessments:** Formal engagements with independent, third-party testers regularly validate whether key logical controls are operating effectively to fulfill the service obligations of various regulatory bodies. Council of Registered Ethical Security Testers (CREST)-certified personnel carry out the assessments based on OWASP Top 10 risks and other service-applicable threats. Microsoft tracks all threats found to closure.
3. **Continuous system vulnerability testing:** Microsoft carries out regular testing in which teams attempt to breach the system by using emerging threats, blended threats, and advanced persistent threats. Other teams attempt to block such attempts to breach.
4. **Microsoft Online Services Bug Bounty Program**: This program operates a policy of allowing limited, customer-originated, vulnerability assessments on Microsoft online services. For more information, see [Microsoft Online Services Bug Bounty Terms](https://www.microsoft.com/msrc/bounty-terms).

The Microsoft online services engineering teams periodically publish various compliance documents. You can access several of those documents under a non-disclosure agreement from the [Microsoft Cloud Service Trust Portal](https://aka.ms/STP) or from the Service Assurance area of the [Microsoft Purview portal](https://purview.microsoft.com).

## Attack simulation

Microsoft engages in ongoing attack simulation exercises and live-site penetration testing of our security and response plans with the intent to improve detection and response capability. Microsoft regularly simulates real-world breaches, conducts continuous security monitoring, and practices security incident response to validate and improve the security of Microsoft online services.

Microsoft executes an assume breach security strategy by using two core teams:

### Red teams

Microsoft Red teams are groups of full-time staff within Microsoft that focus on breaching Microsoft's infrastructure, platform, and Microsoft's own tenants and applications. They're the dedicated adversary (a group of ethical hackers) that perform targeted and persistent attacks against online services (but not customer applications or data). They provide continuous 'full spectrum' validation (for example, technical controls, paper policy, human response, etc.) of service incident response capabilities.

### Blue teams

Microsoft Blue teams consist of dedicated security responders and members from across the security incident response, engineering, and operations teams. They operate independently and separately from the Red teams. The Blue teams follow established security processes and use the latest tools and technologies to detect and respond to attacks and penetration attempts. Just like real-world attacks, the Blue teams don't know when or how the Red team's attacks will occur or what methods they might use. Their job, whether it's a Red team attack or an actual assault, is to detect and respond to all security incidents. For this reason, the Blue teams are continuously on call and must react to Red team breaches the same way they would for any other adversary.

Microsoft staffs separate full-time Red teams and Blue teams across various divisions. These teams conduct operations both across services and within them. Referred to as *Red Teaming*, the approach tests Microsoft services' systems and operations by using the same tactics, techniques, and procedures as real adversaries. The tests run against the live production infrastructure, without the foreknowledge of the infrastructure and platform engineering or operations teams. This approach tests security detection and response capabilities, and helps identify production vulnerabilities, configuration errors, invalid assumptions, or other security issues in a controlled manner. Every Red team breach is followed by full disclosure between the Red team and Blue team, including service teams, to identify gaps, address findings, and significantly improve breach response.

Note

No customer data is targeted during Red Teaming or live site penetration exercises. The tests are against Microsoft 365 and Azure infrastructure and platforms, as well as Microsoft's own tenants, applications, and data. Customer tenants, applications, and data hosted in Azure, Dynamics 365, or Microsoft 365 are never targeted per the agreed to rules of engagement.

### Joint exercises

At times, the Microsoft Blue and Red teams conduct joint operations where the relationship during the operation is more partner than adversarial with a select set of employees from each team. The teams coordinate these exercises well to drive a more targeted set of outcomes through real-time collaboration between ethical hackers and responders. These 'purple team' exercises are highly tailored for each operation to maximize the opportunity, but fundamental to each operation is high-bandwidth information sharing and partnership to achieve the objectives.
