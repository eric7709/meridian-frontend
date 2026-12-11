# Fee portal integration notes

## Included
- Student `/student/fees` page and sidebar navigation.
- Admin `/admin/fees` page and sidebar navigation.
- Admin cash-at-school payment recording through the existing `POST /api/meridian/fees/payments` endpoint.
- Student payment history through the existing `GET /api/meridian/students/me/fees` endpoint.
- Admin payment history and totals through the existing fee endpoints.
- Corrected portal React Query keys so the student profile (`/students/me`) and fee history (`/students/me/fees`) do not share the same cache key.
- Corrected the fee summary query key so summary data is not cached as a payment-list response.

## Backend capabilities verified in the supplied Java source
The backend supports recording a payment with `amount`, `paidOn`, `reference`, `studentId`, and `termId`; listing payment history; and reading collection totals. The Fees module must be enabled in School Settings or these endpoints return 404.

## Not implemented by the supplied backend
There is no fee invoice/obligation model, fee-category/amount setup, balance calculation, payment initiation endpoint, payment-provider integration, or payment verification endpoint. Therefore:
- The student page shows actual recorded payment history and totals only; it does not invent a fee amount or outstanding balance.
- The online-payment panel is intentionally marked as coming soon rather than pretending a payment was processed.
- Admin can record a cash payment received at school. The current API does not persist a structured payment-method field or staff receiver identity, so the page does not claim those are saved.

## To finish online payments and true paid/unpaid status
The backend needs fee structures/invoices per student and term, a payment initiation endpoint connected to a provider (e.g. Monnify/Paystack/Flutterwave), a provider callback/webhook plus server-side verification, and a transaction status/payment-method/recorded-by audit trail. A student's balance should be computed from invoice amount less verified payments, not from a manually toggled label.

The supplied frontend archive did not include `tsconfig.json` or `next-env.d.ts`, so this patch adds the standard Next.js TypeScript setup with the `@/*` path alias already used throughout the app.
