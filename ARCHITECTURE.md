# Layered Feature Architecture (LFA)

> A scalable, plug-and-play mobile architecture for Expo Router apps.
> Separates concerns across four strict layers: **API → Query → Feature → Screen**.
> Swapping the backend requires changing exactly one file per domain.

---

## Table of Contents

1. [Core Philosophy](#core-philosophy)
2. [Folder Structure](#folder-structure)
3. [Layer Breakdown](#layer-breakdown)
4. [Auth Flow (Full Trace)](#auth-flow-full-trace)
5. [Known Issues & Fixes](#known-issues--fixes)
6. [Backend Swap Guide](#backend-swap-guide)
7. [Future Features Structure](#future-features-structure)

---

## Core Philosophy

| Principle | What it means |
|---|---|
| **One file to swap** | `api/auth.ts` is the only file that changes when the NestJS backend is ready |
| **Schemas are the truth** | All validation lives in `features/*/schemas/` — no inline Zod, no inline rules |
| **Hooks own the logic** | Forms, state, and navigation live in feature hooks — components stay dumb |
| **Context owns global state** | `AuthContext` is a state machine, not a data fetcher |
| **No hardcoded colors** | All UI uses theme tokens (`text-foreground`, `bg-primary`, etc.) |

---

## Folder Structure

```
bare-expo/
│
├── app/                          # Expo Router screens (routing only, zero logic)
│   ├── index.tsx                 # Entry point — redirects based on auth status
│   ├── _layout.tsx               # Root layout (providers: Theme, QueryClient, Auth)
│   ├── (auth)/                   # Auth group — unauthenticated routes
│   │   ├── _layout.tsx           # Auth stack layout (KeyboardAvoidingView etc.)
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   ├── forgot-password.tsx
│   │   └── verify-email.tsx
│   └── (main)/                   # Main group — authenticated + guest routes
│       ├── _layout.tsx           # Tab navigator + DrawerComponent overlay
│       ├── home.tsx
│       ├── bookmarks.tsx
│       ├── quran.tsx             # Progress screen
│       ├── profile.tsx
│       └── explore.tsx           # Hidden from tab bar (href: null)
│
├── api/                          # ★ SWAP LAYER — only file that changes for real backend
│   ├── auth.ts                   # Mock → real API swap guide inside
│   └── config/
│       ├── createApiClient.ts    # Axios/fetch client factory
│       └── clients.ts            # Named client instances
│
├── features/                     # Feature slices (self-contained vertical modules)
│   └── auth/
│       ├── components/           # UI — consumes hooks, renders nothing it owns
│       │   ├── sign-in-form.tsx
│       │   ├── sign-up-form.tsx
│       │   ├── forgot-password-form.tsx
│       │   ├── verify-email-form.tsx
│       │   └── auth-submit-button.tsx
│       ├── hooks/                # Form orchestration — schema + mutation + navigation
│       │   ├── use-sign-in-form.ts
│       │   ├── use-sign-up-form.ts
│       │   ├── use-forgoten-password.ts  # Note: typo — rename to use-forgot-password.ts
│       │   └── use-verify-email-form.ts
│       ├── schemas/
│       │   └── auth.schema.ts    # Zod schemas — single source of truth for validation
│       └── types/
│           └── index.ts          # All auth TypeScript types
│
├── hooks/                        # Shared React Query wrappers
│   └── api/
│       └── auth/
│           ├── useLogin.ts       # useMutation → api/auth.login
│           ├── useSignUp.ts      # useMutation → api/auth.signUp
│           ├── useForgotPassword.ts
│           └── useVerifyOtp.ts
│
├── context/                      # Global state (React Context + useReducer)
│   ├── AuthContext.tsx           # Auth state machine (initializing/auth/guest/unauth)
│   └── DrawerContext.tsx         # Drawer open/close state
│
├── components/
│   ├── ui/                       # Design system primitives (shadcn-RN style)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── text.tsx
│   │   ├── separator.tsx
│   │   └── badge.tsx
│   └── shared/                   # App-level reusable layout components
│       ├── header-main.tsx       # Top bar with greeting, theme toggle, drawer trigger
│       ├── drawer.tsx            # Custom animated side panel
│       ├── max-container.tsx     # Safe area + max-width wrapper
│       └── theme-switcher.tsx    # Standalone theme toggle (currently unused in favour of header)
│
├── lib/
│   ├── useColorScheme.tsx        # NativeWind color scheme hook (toggleColorScheme etc.)
│   ├── utils.ts                  # cn() — class merging utility
│   └── theme.ts                  # Theme constants (fonts, spacing)
│
├── hooks/                        # Non-API hooks
│   ├── use-color-scheme.ts       # Native color scheme (used by legacy components)
│   └── use-theme-color.ts        # Maps theme key → color value
│
├── constants/
│   └── theme.ts                  # Fonts, static theme values
│
├── global.css                    # NativeWind CSS variables (light + dark tokens)
├── tailwind.config.js            # Tailwind/NativeWind config
├── babel.config.js               # Babel (NativeWind plugin)
└── metro.config.js               # Metro bundler config
```

---

## Layer Breakdown

### Layer 1 — API (`api/`)

```
User action
    └── api/auth.ts                ← ONLY FILE TO CHANGE FOR REAL BACKEND
         login() / signUp() / verifyOtp() / forgotPassword()
```

- Pure async functions, no React
- Currently mock — each function has a `SWAP →` comment with exact endpoint + body
- `buildSession()` produces a full `AuthSession` (user + tokens + expiry)
- Demo errors built in: `password === 'wrongpass'` fails login, `code === '000000'` fails OTP

### Layer 2 — Query Hooks (`hooks/api/`)

```
api/auth.ts
    └── hooks/api/auth/
         useLogin.ts       → useMutation wrapping login()
         useSignUp.ts      → useMutation wrapping signUp()
         useForgotPassword → useMutation wrapping forgotPassword()
         useVerifyOtp      → useMutation wrapping verifyOtp()
```

- Thin React Query wrappers — no business logic
- `useLogin` and `useVerifyOtp` call `setSession()` on success (updates global auth state)
- `isPending`, `isError`, `mutateAsync` exposed to feature hooks above

### Layer 3 — Feature Hooks (`features/auth/hooks/`)

```
hooks/api/auth/useLogin
features/auth/schemas/auth.schema.ts
    └── features/auth/hooks/use-sign-in-form.ts
         - react-hook-form + zodResolver
         - serverError state
         - handleSubmit (calls mutateAsync, catches errors, navigates)
         - handleGuestLogin
         → returns: { form, serverError, isLoading, handleSubmit, ... }
```

- Owns: form state, server error, navigation, loading state
- Does NOT own: UI, validation rules (those are in schemas)

### Layer 4 — Feature Components (`features/auth/components/`)

```
features/auth/hooks/use-sign-in-form.ts
    └── features/auth/components/sign-in-form.tsx
         - Calls useSignInForm()
         - Renders Controller fields, error messages, submit button
         - Zero logic — only layout and UI
```

### Layer 5 — Screens (`app/(auth)/`)

```
features/auth/components/sign-in-form.tsx
    └── app/(auth)/sign-in.tsx
         - Just renders <SignInForm />
         - No logic, no hooks (except layout-level like useSafeAreaInsets)
```

---

## Auth Flow (Full Trace)

```
App Launch
    │
    ▼
app/index.tsx
    ├── status === 'initializing'  → show spinner (reading AsyncStorage)
    ├── status === 'authenticated' → Redirect /(main)/home
    ├── status === 'guest'         → Redirect /(main)/home
    └── status === 'unauthenticated' → Redirect /(auth)/sign-in

─────────────────────────────────────────────────────────

Sign In Flow
    sign-in.tsx → SignInForm → useSignInForm()
        │
        ├── useLogin() → api.login(email, password)
        │       └── onSuccess → setSession(session) → AsyncStorage.setItem + dispatch SET_SESSION
        │
        ├── Success → router.replace('/(main)/home')
        ├── Error   → serverError shown inline in form
        └── Guest   → loginAsGuest() → dispatch SET_GUEST → router.replace('/(main)/home')

─────────────────────────────────────────────────────────

Sign Up Flow
    sign-up.tsx → SignUpForm → useSignUpForm()
        │
        ├── useSignUp() → api.signUp(name, email, password)
        │       └── Returns { email } — no session yet (email must be verified)
        │
        └── Success → router.push('/(auth)/verify-email', { params: { email } })

─────────────────────────────────────────────────────────

Verify Email Flow
    verify-email.tsx (receives email param)
        └── VerifyEmailForm → useVerifyEmailForm(email)
                │
                ├── useVerifyOtp() → api.verifyOtp(email, code)
                │       └── onSuccess → setSession(session) → authenticated
                │
                ├── Success → router.replace('/(main)/home')
                ├── Resend  → useForgotPassword() → api.forgotPassword(email)
                └── Error   → serverError shown inline

─────────────────────────────────────────────────────────

Forgot Password Flow
    forgot-password.tsx → ForgotPasswordForm → useForgotPasswordForm()
        │
        ├── useForgotPassword() → api.forgotPassword(email)
        └── Success → router.push('/(auth)/verify-email', { params: { email } })
            (verify-email reused for password reset OTP)

─────────────────────────────────────────────────────────

Logout
    drawer.tsx → handleLogout()
        └── AuthContext.logout()
                └── AsyncStorage.removeItem(SESSION_KEY)
                    dispatch SET_UNAUTHENTICATED
                    → app/index.tsx redirects to /(auth)/sign-in
```

### AuthContext State Machine

```
         ┌─────────────────┐
         │   initializing   │  ← app just launched, reading storage
         └────────┬────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
   session found       no session
        │                   │
        ▼                   ▼
  authenticated       unauthenticated
        │                   │
        │              loginAsGuest()
        │                   │
        │                   ▼
        │                 guest
        │                   │
        └──── logout() ─────┘
                  │
                  ▼
           unauthenticated
```

---

## Known Issues & Fixes

### 1. Login accepts any credentials (by design — mock)
The mock `api/auth.login()` accepts any email/password except `'wrongpass'`. This is intentional for development — the real backend will enforce credential validation. **This is not a bug — it's a mock.**

### 2. Sign Up doesn't persist user (mock limitation)
`api/auth.signUp()` returns `{ email }` but doesn't store the user anywhere. The OTP verify step creates the session directly. When the real backend lands, `signUp` will create the user server-side and `verifyOtp` will confirm the email and return the session.

### 3. Typo in filename
`features/auth/hooks/use-forgoten-password.ts` — missing a `t`. Should be `use-forgot-password.ts`.

### 4. Token storage (upgrade when backend is ready)
Currently using `AsyncStorage` (plain storage). When real JWTs are used, move to `expo-secure-store` for encrypted token storage. The `SESSION_KEY` and `persistSession/loadPersistedSession` functions in `AuthContext.tsx` are the only things to change.

### 5. No token refresh interceptor wired up
`api/auth.ts` exports `refreshToken()` and `api/config/createApiClient.ts` has the client factory — but the 401 interceptor that calls `refreshToken()` on expired access tokens is not yet wired into the auth flow.

---

## Backend Swap Guide

When the NestJS backend is ready, change **only** `api/auth.ts`:

```ts
// BEFORE (mock)
export async function login(payload: LoginPayload): Promise<AuthSession> {
  await delay(900);
  return buildSession(nameFromEmail(payload.email), payload.email);
}

// AFTER (real)
export async function login(payload: LoginPayload): Promise<AuthSession> {
  const res = await apiClient.post('/auth/login', payload);
  return {
    user: res.data.user,
    accessToken: res.data.accessToken,
    refreshToken: res.data.refreshToken,
    expiresAt: Date.now() + res.data.expiresIn * 1000,
  };
}
```

Everything above that layer (query hooks, feature hooks, components, screens) stays exactly the same.

---

## Future Features Structure

Follow this pattern for every new feature:

```
features/
└── {feature-name}/
    ├── components/     # UI components for this feature
    ├── hooks/          # Form hooks, business logic hooks
    ├── schemas/        # Zod validation schemas
    └── types/          # TypeScript interfaces

api/
└── {feature-name}.ts   # API functions (one file per domain)

hooks/api/
└── {feature-name}/
    ├── useGet{Feature}.ts    # useQuery
    └── useUpdate{Feature}.ts # useMutation
```

### Planned Features

#### Quran / Progress Tracking
```
features/quran/
├── components/
│   ├── surah-card.tsx
│   ├── progress-bar.tsx
│   └── reading-streak.tsx
├── hooks/
│   ├── use-reading-progress.ts
│   └── use-streak.ts
├── schemas/
│   └── quran.schema.ts
└── types/index.ts

api/quran.ts              → GET /quran/progress, POST /quran/mark-read
hooks/api/quran/
├── useQuranProgress.ts
└── useMarkRead.ts
```

#### Bookmarks
```
features/bookmarks/
├── components/
│   ├── bookmark-card.tsx
│   └── bookmark-list.tsx
├── hooks/
│   └── use-bookmarks.ts
└── types/index.ts

api/bookmarks.ts          → GET /bookmarks, POST /bookmarks, DELETE /bookmarks/:id
hooks/api/bookmarks/
├── useGetBookmarks.ts
└── useToggleBookmark.ts
```

#### User Profile
```
features/profile/
├── components/
│   ├── profile-form.tsx
│   ├── avatar-picker.tsx
│   └── stats-card.tsx
├── hooks/
│   └── use-profile-form.ts
├── schemas/
│   └── profile.schema.ts
└── types/index.ts

api/profile.ts            → GET /profile, PATCH /profile, POST /profile/avatar
hooks/api/profile/
├── useGetProfile.ts
└── useUpdateProfile.ts
```

#### Notifications
```
features/notifications/
├── components/
│   ├── notification-item.tsx
│   └── notification-list.tsx
├── hooks/
│   └── use-notifications.ts
└── types/index.ts

api/notifications.ts      → GET /notifications, PATCH /notifications/:id/read
hooks/api/notifications/
├── useGetNotifications.ts
└── useMarkNotificationRead.ts
```

#### Subscription / Paywall (future monetisation)
```
features/subscription/
├── components/
│   ├── plan-card.tsx
│   └── paywall-gate.tsx
├── hooks/
│   └── use-subscription.ts
└── types/index.ts

api/subscription.ts       → GET /subscription, POST /subscription/checkout
hooks/api/subscription/
└── useSubscription.ts
```

---

## UI Architecture

### Design System Tokens (global.css)
All colors are CSS variables consumed by NativeWind. Never use hardcoded hex values in components.

| Token | Usage |
|---|---|
| `bg-background` | Screen background |
| `bg-card` | Card / elevated surface |
| `bg-primary` | Brand color (teal) |
| `text-foreground` | Primary text |
| `text-muted-foreground` | Secondary / placeholder text |
| `text-primary-foreground` | Text on primary bg |
| `border-border` | Dividers, input borders |
| `bg-destructive` | Error states |
| `text-destructive` | Error text |

### Component Hierarchy
```
components/ui/          ← Primitives (never import from features)
components/shared/      ← App-level layout (can import context + ui)
features/*/components/  ← Feature UI (imports ui + shared + feature hooks)
app/                    ← Screens (import feature components only)
```
