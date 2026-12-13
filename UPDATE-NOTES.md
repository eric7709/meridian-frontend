# Update notes

## 1. Head Boy / Head Girl crown + prefect icons
- Student dashboard banner: gold crown chip, crown beside the name, gold watermark crown.
- New "Head of the student body" card under the banner (`HeadPrefectCard.tsx`, replaces `PrefectBadge.tsx`).
- TopNav: crown before the name, gold avatar ring + crown, "Student · Head Girl" label.
- Other prefect posts get a matching icon (edit `ICON_RULES` in `features/prefect/utils/index.ts`).

## 2. Sign-in fixes (superadmin could not log in)
- `features/auth/utils/mapUser.ts`: no longer rejects a valid login because the account has no email/full name;
  recognises SUPERADMIN / SUPER_ADMIN / an `superAdmin: true` flag; clear error for unsupported roles.
- `shared/utils/axiosInstance.ts`: login/refresh/forgot/reset calls no longer send an old token or branch header.
- `features/auth/hooks/useAuthLogin.ts`: clears a stale `branchId` on a fresh sign-in.
- `screens/AuthScreens/ui/AuthFormPanel.tsx` + `features/auth/utils/loginError.ts`: the red box now says the real
  reason (wrong password / account blocked / server unreachable / CORS / timeout / 5xx) with an HTTP status or URL hint.

## 3. Admin Prefects page is now a table (needs the backend change in `backend/src/.../prefect/PrefectController.java`)
- `/admin/prefects`: table of EVERY post the superadmin created (Post, Section, Held by, Status, Action).
  Pen = change the holder, plus = assign a student to a vacant post. Search + Section/Status filters, "Showing X of Y".
- Clicking pen/plus opens a modal listing every eligible student for that post (active, enrolled this session,
  same Junior/Senior section) with search and paging. Students who already hold another post are shown as "Holds ...".
- Superadmin also gets "Add post" and a delete icon per row.
- Backend: `GET /prefects` now returns the holder's name, student no. and class; new `GET /prefects/{id}/students`.
- Removed the duplicate "Prefects" sidebar entry; `Modal` gained an optional `size="lg"`.

## 4. Branch dropdown on create forms (superadmin only)
A searchable "Branch" field now appears at the top of the forms that create branch-owned records, and ONLY for a
superadmin. A branch admin never sees it (their own branch is used). It starts on the branch picked in the top bar.
- Student registration (Admission section), Create classroom, Set fees, New announcement
  (announcements also offer "All branches (school-wide)"), New administrator (was a plain select).
- Dropdowns inside those forms follow the chosen branch (teachers, classes to copy, existing fees, announcement
  recipients) and are cleared when the branch changes.
- How: `axiosInstance` accepts a per-request `branchId` (sent as the `X-Branch-Id` header the backend already honours
  for superadmins; `null` = every branch). Reusable pieces: `shared/ui/BranchSelect.tsx`,
  `features/branch` (`useBranches`, `useBranchChoice`), `features/auth/hooks/useIsSuperAdmin.ts`.
- No backend change needed for this part.
- Not changed on purpose: departments, subjects, sessions, terms and grade scales belong to no branch.
