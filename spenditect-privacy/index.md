# Privacy Policy — Spenditect

**Effective date:** 06 December 2026

**Developer:** Sithira Perera

**Contact:** sithiraindulaperera@gmail.com


Spenditect ("the app", "we", "us") is a personal and household finance app for Android. It is built to work **offline**, and your financial data stays **on your device**. This policy explains what data the app handles, how it handles it, and the choices you have.

## 1. Summary

- Spenditect does **not** collect, upload, sell, or share your personal or financial data.
- The app does **not** request the Internet permission and has no servers, accounts, analytics, advertising, or third-party tracking SDKs.
- All data is stored locally in an **encrypted** database on your device.
- Bank notification reading is **optional**. It is limited to the banking apps you select, and messages are processed on your device only.

## 2. Data the app processes on your device

The app stores the following information **only on your device**:

| Data | Source | Purpose |
|---|---|---|
| Transactions, amounts, dates, merchants, notes, categories | Entered by you, or parsed from bank alerts, shared text, or CSV files you import | Expense tracking, budgets, and reports |
| Account names, types, and the **last 4 digits** of cards or accounts (optional) | Entered by you | Organizing transactions by account |
| Budgets, savings goals, recurring rules, debts, assets (e.g., EPF/ETF, gold, property) | Entered by you | Financial planning features |
| Household or family profile names | Entered by you | Separating spending between people |
| App preferences (language, theme, security settings) | Set by you | App configuration |
| App lock PIN or password (stored only as a salted **Argon2id hash**, never in plain text) | Set by you | Protecting access to the app |

The app never asks for full card numbers, CVVs, banking PINs, or online banking passwords. Please don't enter them.

## 3. Notification access (optional)

If you choose to enable **Notification Access** for Spenditect:

- The app reads the text of notifications **only from the banking apps you explicitly select** inside Spenditect. It ignores notifications from all other apps.
- The text is used only to detect financial transactions and add them to your ledger or Review Queue.
- One-time passwords (OTPs), login alerts, and promotional messages are ignored.
- Any retained alert snippets are encrypted and automatically deleted after **7 days**.
- No notification content ever leaves your device.

You can turn off notification access at any time in **Android Settings → Notifications → Device & app notifications** (the wording varies by device).

The app does **not** request permission to read your SMS inbox.

## 4. Shared text and imported files

- **Share to Spenditect:** When you share text (such as a bank SMS) to the app, it parses the text locally.
- **CSV import:** When you choose a bank statement CSV file using Android's file picker, the app reads only that file, locally. It has no broad access to your storage.

## 5. Biometric authentication (optional)

If you enable fingerprint or face unlock, authentication is handled by Android's secure biometric system. Spenditect never receives or stores your biometric data. It only receives a success or failure result.

## 6. Security

- Your database is encrypted with **SQLCipher (AES-256)**. A random key protects it, and that key is secured by the **Android Keystore**.
- App lock credentials are hashed with **Argon2id** and a unique salt.
- The app can lock automatically when sent to the background, and you can optionally block screenshots and screen recording.
- Android Auto Backup is **disabled**, so your financial data is not copied to cloud backups.

## 7. Backups

You can create an **encrypted backup file (`.pfbackup`)** protected by a password you choose (Argon2id + AES-256-GCM). You decide where it is saved, for example on your device or in a cloud storage app you select. Spenditect does not upload backups anywhere. If you store a backup with a third-party service, that service's privacy policy applies.

If you forget your app lock credentials or backup password, the data cannot be recovered by us, because we never have access to it.

## 8. Data sharing

We do **not** share, sell, rent, or transfer your data to any third party. Because the app has no Internet access, no data is transmitted off your device by the app.

## 9. Data retention and deletion

Your data stays on your device until you delete it. You can:

- Delete individual records inside the app.
- Clear all app data via **Android Settings → Apps → Spenditect → Storage → Clear storage**.
- Uninstall the app, which permanently removes all locally stored data.

Encrypted backup files you exported are not removed by uninstalling. Delete them manually if you no longer need them.

## 10. Children's privacy

Spenditect is not directed at children under 13 (or the minimum age in your country). We do not knowingly collect any personal information from children. In fact, we do not collect personal information from anyone.

## 11. Changes to this policy

We may update this policy when the app changes. Updates will be posted at this page with a new effective date. Significant changes will also be noted in the app's release notes.

## 12. Contact

If you have questions about this policy, contact us at **sithiraindulaperera@gmail.com**.
