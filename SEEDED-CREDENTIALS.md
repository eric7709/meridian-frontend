# Seeded logins (development only)

Created by `config/DataSeeder.java` when `meridian.seed.enabled=true` — the default in the `dev`
profile. With seeding off (any real deployment) **none of these accounts exist**.

| Role | Email (the `identifier` field) | Staff / Student no. | Password |
| --- | --- | --- | --- |
| ADMIN | `admin@meridian.test` | `ADM/001` · staff `STF/001` | `Password@123` |
| TEACHER | `teacher@meridian.test` | `TCH/001` · staff `STF/002` | `Password@123` |
| STUDENT | `student1@meridian.test` | `STU/2026/001` | `Password@123` |
| STUDENT | `student2@meridian.test` | `STU/2026/002` | `Password@123` |
| STUDENT | `student3@meridian.test` | `STU/2026/003` | `Password@123` |

All five share one password: **`Password@123`** (the seeder hashes it with BCrypt once).

Names, for matching rows in the UI:

| Email | Full name | Notes |
| --- | --- | --- |
| `admin@meridian.test` | Adaeze Obi | in the Sciences department |
| `teacher@meridian.test` | Chinedu Bello | owns the seeded teaching assignment, so result sheets and marks work |
| `student1@meridian.test` | Amaka Nwosu | SS2 A — has scores and attendance |
| `student2@meridian.test` | Tunde Salami | SS2 A |
| `student3@meridian.test` | Grace Eze | JSS1 A |

## Logging in

`identifier` accepts either the email or the `ADM/001`-style number.

```bash
curl -X POST http://localhost:8080/api/meridian/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"identifier":"admin@meridian.test","password":"Password@123"}'
```

```json
{
  "accessToken": "eyJhbGciOiJIUzUxMiJ9…",
  "refreshToken": "szQsdHp0z0Dca…",
  "tokenType": "Bearer",
  "expiresInMinutes": 30,
  "refreshExpiresInMinutes": 20160,
  "user": {
    "id": 1,
    "identifier": "ADM/001",
    "email": "admin@meridian.test",
    "fullName": "Adaeze Obi",
    "role": "ADMIN",
    "active": true
  }
}
```

Use it on every other call:

```bash
curl http://localhost:8080/api/meridian/students -H "Authorization: Bearer $ACCESS_TOKEN"
```

In the frontend, this is the login field rename to watch: the response carries **`accessToken`**, and
you store it under the `token` key your `axiosInstance` already reads, plus `refreshToken` separately.

## Things worth knowing

- **The password is the same for everyone** and is printed in the startup log, on purpose — it is
  seed data, not a secret. Change it before anything resembling a real deployment.
- **Changing it works without a mail server**: `POST /api/meridian/auth/forgot-password
  {"email":"admin@meridian.test"}` answers `202` and, while `meridian.auth.expose-reset-token` is on,
  also returns `resetToken` and `resetLink`; post either to `POST /api/meridian/auth/reset-password`
  with `{"token":"…","newPassword":"…"}`. A reset revokes every session of that account.
- **Access tokens last 30 minutes**, refresh tokens 14 days and rotate on every use — replaying a
  spent refresh token revokes all sessions of the account (that is deliberate, it reads as theft).
- **No `IT_SUPPORT` user is seeded.** The role exists and passes the admin-only checks on images and
  audit logs, but you would have to create the account yourself.
- Effective permissions, briefly: **ADMIN** everything (approve result sheets, settings, modules,
  logo, audit logs, set anyone's photo); **TEACHER** their own assignments, marks, submission,
  attendance; **STUDENT** their own results, report card, attendance and timetable, read-only.
