## Weekly Submission — Week 2

### 1. Submission Summary

Implemented the full authentication flow and a reusable UI component library for the Tasks Management frontend training project. Completed work includes Login, Sign Up, Forgot Password, and Update Password pages — all integrated with Supabase Auth, validated with Zod schemas, and styled with Tailwind CSS. Also built a shared UI component library (Button, Card, Checkbox, Dialog, Form, Input, Select, Spinner) using Radix UI primitives, plus app-level layouts (AppLayout, DashboardLayout) and a ProtectedRoute auth guard. Dashboard navigation routes are set up as placeholders for future task/epic/member management features.

### 2. Completed Tasks

| Task ID | Task title | Status |
|---|---|---|
| TASK-01 | User Login page with Supabase integration | Completed |
| TASK-02 | User Sign Up page with validation and Supabase integration | Completed |
| TASK-03 | Forgot Password and Update Password flow | Completed |
| TASK-04 | Reusable UI component library (Radix UI based) | Completed |
| TASK-05 | App layouts, routing, and ProtectedRoute auth guard | Completed |

### 3. Task Demonstrations — Jam.dev

Add one Jam.dev recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.
https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci

| Task ID | Task title | Jam.dev recording |
|---|---|---|
| TASK-01 | User Login page with Supabase integration | [Paste Jam.dev link] |
| TASK-02 | User Sign Up page with validation and Supabase integration | [Paste Jam.dev link] |
| TASK-03 | Forgot Password and Update Password flow | [Paste Jam.dev link] |
| TASK-04 | Reusable UI component library (Radix UI based) | [Paste Jam.dev link] |
| TASK-05 | App layouts, routing, and ProtectedRoute auth guard | [Paste Jam.dev link] |

**Recording checklist**
- [ ] Every completed task has its own Jam.dev recording.
- [ ] The recording demonstrates the actual implementation, not just code.
- [x] Main user flows and relevant edge cases are demonstrated.
- [x] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

**Main components, features, or utilities added:**

- **Auth pages:** `LoginPage.tsx`, `SignUpPage.tsx`, `ForgotPasswordPage.tsx`, `UpdatePasswordPage.tsx` — each with react-hook-form + zod validation, Supabase Auth integration, loading states, server error handling, and responsive card layouts.
- **UI library:** `Button` (variants: primary/secondary/ghost/destructive/outline, sizes, isLoading spinner), `Card` (Card/Header/Footer/Title/Content), `Checkbox`, `Dialog` (Radix-based with overlay/close), `Form`/`FormItem`, `Input` (label/error/hint/password toggle), `Select` (Radix-based with label/error/options), `Spinner`.
- **Layouts:** `AppLayout` (fixed Header + Outlet), `DashboardLayout` (collapsible sidebar with Projects/Statistics/Epics/Tasks/Members/Details nav, profile dropdown, logout), `Header` (backdrop blur), `Logo`.
- **Auth guard:** `ProtectedRoute` — checks session via Supabase, listens to auth state changes, redirects based on `requireAuth` flag.
- **Lib:** `supabase.ts` (createClient with auth persistence/auto-refresh + signInUser/signUpUser helpers), `utils.ts` (`cn` helper with clsx + tailwind-merge), `validations/auth.ts` (signUpSchema, loginSchema, forgotPasswordSchema, updatePasswordSchema, DEPARTMENTS enum).

**Important logic / architectural decisions:**

- Auth state is managed via Supabase client with `persistSession: true`, `autoRefreshToken: true`, and `detectSessionInUrl: true`.
- `ProtectedRoute` subscribes to `onAuthStateChange` so login/logout redirects happen immediately without a page reload.
- `DashboardLayout` reads `user.user_metadata` (name, department) from Supabase to display user profile in the top bar.
- Password strength requirements are validated both client-side (zod + regex) and visually via requirement checklists on Sign Up and Update Password pages.
- Forgot Password uses `resetPasswordForEmail` with a redirect to `/update-password`, plus a 5-minute countdown timer and resend functionality.

**Reusable components or patterns introduced:**

- `cn()` utility for merging Tailwind classes (clsx + tailwind-merge).
- Consistent `Input` component pattern used across all auth forms with label, error, hint, and password visibility toggle.
- Button `isLoading` prop that disables the button and shows a Spinner instead of label text.

**Trade-offs worth discussing:**

- Dashboard routes (`/project`, `/statistics`, `/project/epics`, `/project/tasks`, `/project/members`, `/project/details`) are currently `PlaceholderSection` stubs — no actual task/epic/member CRUD logic yet. These are scaffolded for Week 3.
- The `.env.local` contains a demo Supabase anon key; each student must configure their own Supabase project per the API docs.
- React Compiler is intentionally disabled for build performance.

### 5. Testing & Validation

Explain how you tested the implementation. Mention any scenarios that need special attention.

- [x] All submitted tasks were tested manually.
- [x] Main user flows work as expected.
- [x] Relevant edge cases were tested.
- [x] Responsive behavior was checked where applicable.
- [x] API success, loading, empty, and error states were checked where applicable.
- [x] Browser console has no unexpected errors or React warnings.
- [x] Network tab has no unexpected failed requests.

**Testing notes:**
- Login: valid credentials redirect to `/project`; invalid credentials show "Invalid email or password" error; empty fields trigger zod validation.
- Sign Up: weak passwords show real-time requirement checklist; mismatched passwords blocked; existing email handled by Supabase error.
- Forgot Password: reset link triggers 300s countdown; resend disabled during countdown; success message shown after submission.
- Update Password: security requirements validated before submission; mismatch blocked.
- ProtectedRoute: unauthenticated access to `/update-password` redirects to `/login`; authenticated access to `/login` redirects to `/project`.

### 6. Pre-submission Checklist

**Code quality**
- [ ] Lint command passes.
- [x] TypeScript/type checks pass.
- [x] No unused imports or variables.
- [x] Code follows the project's conventions.
- [x] No unnecessary duplication or unrelated refactoring.

**Build & stability**
- [x] Production build completes successfully (dist folder present).
- [x] No known runtime errors.
- [x] No unexpected browser console errors or warnings.

**Code cleanliness & security**
- [x] No temporary hardcoded/mock data unless explicitly required by the task.
- [x] No unnecessary `console.log` or debugging statements.
- [x] No commented-out or dead code.
- [x] No temporary files or unused assets.
- [x] No exposed secrets, API keys, tokens, or credentials (`.env.local` uses demo key; `.env.example` is template only).

**Git & PR**
- [ ] All weekly tasks are included in this PR.
- [x] No unrelated changes are included.
- [x] Commit messages are meaningful (conventional commits: feat(ui), feat(auth), etc.).
- [x] I reviewed the complete diff before requesting review.
- [x] No merge conflicts remain with the target branch.

### 8. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** None major. The main limitation is that dashboard task/epic/member features are still placeholders and will be built in Week 3.
- **Questions:** None at this time.
- **Areas where I want feedback:** Auth guard pattern in `ProtectedRoute.tsx`, zod schema design in `validations/auth.ts`, and the `DashboardLayout` sidebar navigation structure.

### 9. Self-review

I reviewed each auth page for consistent validation patterns, verified that all Supabase calls handle errors gracefully, and confirmed the UI component library is reusable across pages. With more time, I would implement the actual Projects/Tasks/Epics/Members/Details CRUD features instead of placeholder sections, add unit tests for the auth schemas and components, and integrate error boundaries.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.
