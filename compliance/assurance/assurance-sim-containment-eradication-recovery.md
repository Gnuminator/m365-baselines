---
source: https://learn.microsoft.com/compliance/assurance/assurance-sim-containment-eradication-recovery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+fdoCfIzARtRot7DSkPuoyclswg="
last_modified: Sat, 05 Dec 2026 08:23:11 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-sim-containment-eradication-recovery
sha256: 4da26ce1419401623659579ea28118bdccaaaae6f483562f133afef46abdc2f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft security incident management: Containment, eradication, and recovery - Microsoft Service Assurance

Based on the analysis performed by the security response team, the service team develops an appropriate containment and recovery plan to minimize the effect of the security incident. The appropriate service teams then apply that plan in production with support from the security response team.

## Containment

After detecting a security incident, it's important to contain the intrusion before the adversary can access more resources or cause more damage. The primary goal of our security incident response procedures is to limit impact to customers or their data, or to Microsoft systems, services, and applications.

## Eradication

Eradication is the process of eliminating the root cause of the security incident with a high degree of confidence. The goal is two-fold:

- to evict the adversary completely from the environment
- to mitigate the vulnerability (if known) that enabled or could enable the adversary to reenter the environment.

Depending on the nature of the incident, the scope of the security incident, the depth of the penetration, and possible repercussions, the security response team recommends that service teams adopt eradication techniques. Considering the potential business impact that these eradication steps might cause, service teams and the security response team make these decisions after a detailed analysis and approval from the Executive Incident Manager (if necessary).

## Recovery

As the response team gains a reasonable level of confidence that the adversary is evicted from the environment and all known vulnerable paths are eliminated, the individual service teams initiate restoration steps to bring the service to a known and good configuration. These restoration steps are in consultation with the security response team. This activity includes identifying the last known good state of the service, restoring from backups to this state, inspecting vulnerable attack paths in the restored state, and more. The security response team, in consultation with the service teams, determines the best possible recovery plan for the environment.

A key aspect of the recovery is to have enhanced vigilance and controls in place to validate that the recovery plan is successfully executed, and that no signs of breach exist in the environment.

## Customer notification of security incident

If Microsoft determines that a security incident occurred, we notify you without undue delay and within contractual and compliance requirements. After identifying all affected tenants, the corresponding communications team works to identify any relevant regulations that might apply to affected tenants. The communications team uses the appropriate communication channel defined in applicable regulations to notify the appropriate tenant contact.

![Incident response process.](../media/assurance-incident-response-process.png)

Notification includes detailed information about the incident, such as a description of the incident, the effect on customer data, if any, actions taken by Microsoft, and suggested actions for customers to take to resolve the issue and prevent recurrence. Notification is delivered to the designated administrators of the Microsoft online services tenant. To ensure notifications are received, you should ensure that your administrators provide and maintain accurate contact information in their tenant profiles. In addition, depending on the nature of the incident, Microsoft 365 customers can also be notified via the [Microsoft 365 Service Health Dashboard](http://status.yammer.com/).
