---
source: https://learn.microsoft.com/windows/security/identity-protection/windows-hello
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XkKPQBaMjpgw2HvtcOYZUkNYtuI="
last_modified: Sat, 05 Dec 2026 13:11:30 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/windows-hello
sha256: 1a5706f29d2de22300d889a18230edc0c9a43a534b959c16a9b1829e35c09f82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Hello (PIN, face, fingerprint)

## Windows Hello at a glance

Too often, passwords are weak, stolen, or forgotten. Organizations are moving toward passwordless sign-in to reduce the risk of breaches, lower the cost of managing passwords, and improve productivity and satisfaction for their users and customers. Microsoft is committed to helping organizations move toward a secure, passwordless future with Windows Hello, a cornerstone of Windows security and identity protection.

Windows Hello can enable passwordless sign-in by using biometric or PIN verification and provides built-in support for the FIDO2 passwordless industry standard. As a result, people no longer need to carry external hardware like a security key for authentication.

The secure, convenient sign-in experience can augment or replace passwords with a stronger authentication model based on a PIN or biometric data such as facial or fingerprint recognition secured by the Trusted Platform Module (TPM). Step-by-step guidance makes setup easy.

Using asymmetric keys provisioned in the TPM, Windows Hello protects authentication by binding a user's credentials to their device. Windows Hello validates the user based on either a PIN or biometrics match and only then allows the use of cryptographic keys bound to that user in the TPM.

PIN and biometric data stay on the device and can't be stored or accessed externally. Since the data can't be accessed by anyone without physical access to the device, credentials are protected against replay attacks, phishing, and spoofing as well as password reuse and leaks.

Windows Hello can authenticate users to a Microsoft account (MSA), identity provider services, or the relying parties that also implement the FIDO2 or WebAuthn standards.

Windows Hello offers face, fingerprint, and PIN together at sign-in and unlock **(preview)**, and whichever method succeeds first signs the user in. At certain times, such as after a device restarts, Windows Hello asks for the PIN first, and biometrics then work for later unlocks **(preview)**. This approach keeps everyday sign-in fast while requiring a knowledge factor when a device starts up, helping protect a lost or stolen device.

- [Configure Windows Hello](https://support.microsoft.com/topic/dae28983-8242-bb2a-d3d1-87c9d265a5f0)

## Windows Hello PIN at a glance

The Windows Hello PIN, which someone with physical access to the device can enter, can be used for strong multifactor authentication. The TPM protects the PIN and, like biometric data, it never leaves the device. When a user enters their PIN, an authentication key is unlocked and used to sign a request sent to the authenticating server.

The TPM protects against threats including PIN brute-force attacks on lost or stolen devices. After too many incorrect guesses, the device locks. IT admins can set security policies for PINs, such as complexity, length, and expiration requirements.

If your device doesn't have built-in biometrics, Windows Hello uses Virtualization-based Security (VBS) by default to isolate credentials. This added layer of protection helps guard against admin-level attacks. Even when you sign in with a PIN, your credentials are stored in a secure container, ensuring protection on devices with or without built-in biometric sensors.

## Windows Hello biometric at glance

Windows Hello biometric sign-in enhances both security and productivity with a quick and convenient sign-in experience. You don't need to enter your PIN; just use your biometric data for an easy and delightful sign-in.

Windows devices that support biometric hardware, such as fingerprint or facial recognition cameras, integrate directly with Windows Hello, enabling access to Windows client resources and services. Biometric readers for both face and fingerprint must comply with Windows Hello biometric requirements. Windows Hello facial recognition is designed to authenticate only from trusted cameras used at the time of enrollment.

If you attach a peripheral camera to the device after enrollment, you can use it for facial authentication once you validate it by signing in with the internal camera. For added security, you can disable external cameras for use with Windows Hello facial recognition.

### Learn more

- [Configure Windows Hello](https://support.microsoft.com/topic/dae28983-8242-bb2a-d3d1-87c9d265a5f0)
- [Windows Hello biometric requirements](/en-us/windows-hardware/design/device-experiences/windows-hello-biometric-requirements)
- [Windows Hello for Business overview](hello-for-business/)
- [enhanced sign-in security](../hardware-security/enhanced-sign-in-security)
- [Passkeys](passkeys/)
- [FIDO2 security key](fido2-security-keys)
