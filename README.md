# Sagepath Counseling Interactive Booking Portal

This repository contains a lightweight, high-fidelity proof-of-concept (PoC) demonstrating **Step 8: Booking Process** for a mental health telehealth platform. This prototype focuses on showcase-ready client-side authentication guards, protected routing configurations, and deep-linking redirection paradigms.

---

## Technical Demonstrations

This PoC leverages modern React design principles to illustrate how enterprise apps handle state-preserving guards without disrupting user workflows:

1. **Psychologist Profile (`/`)**: A highly polished, public, information-dense overview for *Dr. Elena Vance, Psy.D.* containing credentials and specialties. It highlights a prominent booking call-to-action.
2. **Protected Booking View (`/booking`)**: A secure scheduler allowing patients to customize treatment formats ("Individual Therapy" or "Couples Counseling"), specify slot dates, provide private HIPAA-exempt consultation reasons, and generate an interactive session slip. Accessible strictly to authenticated sessions.
3. **Guard Logic & Redirection (`/login`)**: When unauthenticated clients click "Book a Session", our router guard intercepts requests, records the intended destination (`/booking`), prompts client access smoothly, and fires them straight back to their deep link instantly upon authentication.

---

## How It Works

### 1. RequireAuth (The Guard Shield)
Our `<RequireAuth>` component wraps target protected routes, listening to our lightweight React Context (`AuthContext`).

```tsx
export function RequireAuth({ children }: { children: React.JSX.Element }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to /login but preserve the user's intended destination page
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
```

### 2. Location State & Deep Linking
When `<Navigate>` is triggered, the visitor is redirected to `/login`. Crucially, we pass the current browser state matching original path coordinates in `state.from`. 

Within our `/login` component:
1. We capture the deep link metadata:
   ```typescript
   const location = useLocation();
   const from = location.state?.from?.pathname || '/';
   ```
2. Upon inputting name & simulated credentials, we invoke the mock-login API simulation.
3. Once validated, we call:
   ```typescript
   navigate(from, { replace: true });
   ```
   This replaces the entry in the history stack, carrying the client smoothly to `/booking` without forcing them to manually browse back to the schedule page.

---

## Installation & Running Guide

### 1. Requirements
Ensure you have the latest stable [Node.js](https://nodejs.org/) runtime environment installed on your machine.

### 2. Quick Setup
Within your local copy, install all dependencies:
```bash
npm install
```

### 3. Local Development Mode
Spin up the fast, localized Vite server:
```bash
npm run dev
```

The dev server will output a localized preview address (default is `http://localhost:3000`).

---

## Design System Specifications
* **Brand Theme**: Sage & Warm Stone Light Canvas (evoking trust, peace, safety, and modern clinic professionalism).
* **Typography Pairing**: *Playfair Display* (Editorial headings conveying expert clinical credibility) plus *Plus Jakarta Sans* (Humanistic sans-serif encouraging legibility).
* **Micro-Animations**: Staggered motion transitions designed via `motion/react` to represent responsive user interfaces without lag or layout layout jitters.
