---
source: https://learn.microsoft.com/windows/security/identity-protection/passwordless-strategy/journey-step-1
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sqyr+AGe1BL+U/d9VC/nLpccJYE="
last_modified: Sat, 05 Dec 2026 17:31:48 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/passwordless-strategy/journey-step-1
sha256: 3685f21c684100fefdfff49bbad3e299ff7ec7e4e463457e5c17db004db4a46a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy a passwordless replacement option

[![](images/step-1-on.svg)](journey-step-1)

[![](images/step-2-off.svg)](journey-step-2)

[![](images/step-3-off.svg)](journey-step-3)

![](images/step-4-off.svg)

The first step to password freedom is providing an alternative to passwords. Windows provides an affordable and easy in-box alternative to passwords, *Windows Hello for Business*. Another option is to use *FIDO2 security keys*, but they require the organization to purchase and distribute them.

Both options provide a strong, two-factor authentication to Microsoft Entra ID and Active Directory.

## Identify test users representing the targeted work persona

A successful transition relies on user acceptance testing. It's impossible for you to know how every work persona goes about their day-to-day activities, or how to accurately validate them. You need to enlist the help of users who fit the targeted work persona. You only need a few users from the targeted work persona. As you cycle through step 2, you might want to change a few of the users (or add a few) as part of your validation process.

## Deploy Windows Hello for Business or FIDO2 security keys to test users

Next, you want to plan your password replacement deployment. Your test users need an alternative way to sign-in during step 2 of the journey to becoming passwordless. Use the [Windows Hello for Business planning guide](../hello-for-business/deploy/) to help learning which deployment is best suited for your environment. Next, use one of the deployment guides to deploy Windows Hello for Business. With the Windows Hello for Business infrastructure in place, you can limit Windows Hello for Business enrollments to the targeted work personas. The great news is that you only need to deploy the infrastructure once. When other targeted work personas need to start using Windows Hello for Business, add them to a group. You use the first work persona to validate your Windows Hello for Business deployment.

If you decide to use FIDO2 security keys, follow the [Enable security key sign-in to Windows guide](/en-us/entra/identity/authentication/howto-authentication-passwordless-security-key-windows) to learn how to adopt FIDO2 security keys.

Note

Deployments vary based on how the device is joined to Microsoft Entra ID. Review the planning guide to learn the type of infrastructure required to support your devices.

## Validate passwords and Windows Hello for Business or FIDO2 security keys

In this first step, passwords and your password replacement choice must coexist. You want to validate all scenarios while the targeted work personas can sign in and unlock using Windows Hello or security keys. Users can also sign-in, unlock, and use passwords as needed. Reducing the user-visible password surface too soon can create frustration and confusion with your targeted user personas.

![Screenshot of the Windows lock screen showing the fingerprint, PIN and password credential providers.](images/lock-screen.png)
