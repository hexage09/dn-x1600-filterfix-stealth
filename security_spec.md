# Security Specification — DN-X1600 CFW Community Bulletin Board

## 1. Data Invariants
1. All documents in `/feedback_reports/{reportId}` must have a valid alphanumeric/hyphen/underscore document ID (`<= 128` chars).
2. Every report must include strictly bounded, validated fields matching `firebase-blueprint.json`, with no extra shadow fields.
3. `createdAt` must always equal `request.time` (server timestamp).
4. `isPublic` must always be `true` on creation; list/get reads only return documents where `resource.data.isPublic == true`.
5. No PII (`email`, `phone`, `address`) is ever accepted or stored in `feedback_reports`.
6. If `authorUid` is provided (non-empty), the caller must be signed in with a verified email and `authorUid == request.auth.uid`.
7. Reports are immutable after creation (`allow update: if false`). Only the verified original signed-in author or the verified project admin (`hexage09@gmail.com`) may delete a report.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection**: Create report with extra field `isAdmin: true`.
2. **Oversized Comment (Denial of Wallet)**: Create report with `comment` length > 1000 chars.
3. **Oversized Author Name**: Create report with `authorName` length > 40 chars.
4. **Invalid Version Enum**: Create report with `version: "D"`.
5. **Out-of-Range Rating**: Create report with `rating: 99` or `rating: 0`.
6. **Invalid Safety Status Enum**: Create report with `safetyStatus: "hacked"`.
7. **Timestamp Spoofing**: Create report with client-forged `createdAt` not equal to `request.time`.
8. **Identity Spoofing (`authorUid`)**: Unauthenticated or mismatched caller sets `authorUid: "victim_uid_123"`.
9. **ID Poisoning**: Create report at `/feedback_reports/invalid id with spaces and 200+ chars...`.
10. **Unauthorized Update (Immutability Bypass)**: Any user tries to update an existing report's `rating` or `comment`.
11. **Unauthorized Delete**: Anonymous user or non-owner tries to delete another user's report.
12. **Hidden Record Creation**: Create report with `isPublic: false`.
