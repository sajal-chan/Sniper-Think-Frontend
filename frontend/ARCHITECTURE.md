# Architecture Decision Record — SniperThink Strategy Flow

## 1. Component Architecture

**Decision**: Single orchestrator pattern (StrategyFlow) + four isolated sub-components (StepCard, ProgressIndicator, InterestModal, StepConnector).

**Why**: StrategyFlow owns all shared state (activeStepIndex, selectedStep) and passes typed props down. Sub-components are stateless where possible — they receive data and callbacks, never reach up. This keeps each component independently testable and reusable.

**Trade-off considered**: React Context would avoid prop drilling. Rejected because the component tree is only 2 levels deep — Context adds complexity for zero gain here.

**StepConnector**: Named export from StepCard for co-location — it visually connects consecutive cards, so it lives alongside the component it serves.

---

## 2. Animation Logic

### Five Distinct Entry Animations
Each serves a narrative purpose, not just aesthetic:

- **slideLeft**: Step 1 slides from left → creates introductory "arrival" feeling
- **slideRight**: Step 2 slides from right → alternating rhythm, visual balance
- **zoomIn**: Step 3 scales 0.8→1 → emphasizes the "prediction" moment (insight)
- **flipIn**: Step 4 rotateY 90→0 → most dramatic; signals the "automation gear shift"
- **rotateIn**: Step 5 rotate + translateY → final step "settles" as it lands

### Stagger Delay (Gap 1 Fix)
```javascript
const makeVariants = (index: number) => {
  const delay = index * 0.12;  // step 0 = 0s, step 1 = 0.12s, step 2 = 0.24s, etc.
  return {
    slideLeft: { hidden: {...}, visible: {..., transition: { delay }} }
    // ... other animations also include this delay
  };
};
```

**Why**: Satisfies "transition smoothly to the next step" requirement. When a user scrolls fast and multiple cards enter viewport simultaneously, they still sequence visually (cascade) rather than all popping at once. Creates a sense of "discovering" each step one by one.

**Implementation detail**: `useMemo(() => makeVariants(index), [index])` prevents variant object recreation on re-renders — pure React optimization.

### StepConnector (Gap 1 Fix)
A `motion.div` vertical line rendered between consecutive cards:
- Initial state: `height: 0, opacity: 0`
- Animated to: `height: 100%` when `activeStepIndex > index`
- Uses gradient: teal (`--st-teal`) → border color for visual polish

**Why**: Visual reinforcement of sequential story. User sees the path connecting step by step, reinforcing that this is a progression, not isolated cards.

### Scroll-Driven Progress Bar
```javascript
const progress = useScrollProgress(sectionRef);  // returns 0–1
// Then: width: `${progress * 100}%`
```

Uses `getBoundingClientRect()` + passive scroll listener = **zero scroll jank**. Result (0–1) directly drives progress bar width inline.

### Fire-Once Pattern (useIntersectionObserver)
```javascript
if (entry.isIntersecting) {
  setIsIntersecting(true);
  observer.unobserve(element);  // ← critical: unobserve after first trigger
}
```

Cards **never re-animate on scroll back**. Once a card has entered the viewport, it stays visible and settled. This is the expected UX behavior for a "reveal" animation.

---

## 3. State Management

| State | Owner | Shared? | Why Here |
|---|---|---|---|
| `activeStepIndex` | StrategyFlow | ✅ Yes | Read by ProgressIndicator (dot highlighting), written by StepCard (onVisible) |
| `selectedStep` | StrategyFlow | ✅ Yes | Controls modal open/close — modal is a sibling rendered via AnimatePresence |
| `isHovered` | StepCard | ❌ Local | Per-card visual state; no reason to lift |
| `isMobile` | ProgressIndicator | ❌ Local | Layout concern of that component; doesn't affect other components |
| Form state (name, email, etc.) | InterestModal | ❌ Local | Not shared; modal is self-contained |
| `progress` | StrategyFlow | ❌ Computed | Result of useScrollProgress hook; drives progress bar inline |

**No external state library** (`Redux`, `Zustand`, etc.). All state is React `useState` + `useCallback`. The shallow component tree covers all coordination needs.

**useCallback on all prop callbacks**: Prevents unnecessary re-renders of memoized child components when StrategyFlow re-renders due to scroll progress updates.

---

## 4. Performance Decisions

| Decision | Impact | Trade-off |
|---|---|---|
| Passive scroll listener in useScrollProgress | Browser can optimize scroll handling; runs on compositor thread | No scroll event re-renders until next animation frame |
| IntersectionObserver for card triggers | Offloads to browser engine; native performance | Not supported in IE 11 (acceptable; client is modern SaaS) |
| `observer.unobserve()` after first fire | Each card's observer cleaned up immediately; memory efficient | Cards never re-trigger animations (by design) |
| CSS transitions for hover (background, border-color) | Runs on GPU compositor; no JavaScript reflows | Limited to simple properties; complex animations use Framer Motion |
| Framer Motion for entrances + expand only | Smooth, hardware-accelerated animations | Not used for layout shifts; all layout is CSS flexbox/grid |

---

## 5. API Integration

**Single typed service function** (`registerInterest` in `services/api.ts`):
```typescript
export const registerInterest = async (data: InterestFormData): Promise<InterestResponse>
```

**Modal async states**:
1. User clicks "Book My Audit Call"
2. `loading: true` → spinner appears in button, button disabled
3. On network request:
   - **Success**: `success: true` → teal message shown, modal auto-closes via `setTimeout(..., 2200)`
   - **Error**: `catch (err)` → error message shown in red with `role="alert"`, modal stays open for re-attempt
4. `finally` block always clears loading — **no stuck spinner** even on error

**BASE_URL resolution**: Uses `import.meta.env.VITE_API_URL` (Vite provides this at build time). Falls back to `'http://localhost:5000'` for local dev without `.env` set.

---

## 6. Responsive Design

**ProgressIndicator breakpoint**: 768px (tablet threshold)

| Screen Size | Layout | Position |
|---|---|---|
| Desktop (≥768px) | Fixed vertical column | Right side, centered vertically |
| Mobile (<768px) | Sticky horizontal row | Top of viewport, below progress bar |
| Resize listener | Added + cleaned up | `useEffect` handles window.addEventListener/removeEventListener |

**Step number watermarks**: `fontSize: 'clamp(36px, 10vw, 64px)'` prevents overflow on small screens (<380px). Scales fluidly with viewport.

**Modal**: `maxWidth: 480px` with 16px margins on mobile. Full design adapts via flexbox/margin: 0 auto.

---

## 7. Folder Structure Rationale

```
src/
  components/
    StrategyFlow/         ← feature folder (co-located section + sub-components)
      StrategyFlow.tsx    ← orchestrator
      StepCard.tsx        ← card + StepConnector export
      ProgressIndicator.tsx
      InterestModal.tsx
    ui/                   ← generic UI primitives (reusable across any feature)
      Button.tsx
      Loader.tsx
  hooks/                  ← pure logic, no JSX — easy to test independently
    useIntersectionObserver.ts
    useScrollProgress.ts
  services/               ← API calls — swappable for mocking in tests
    api.ts
  data/                   ← content — decoupled from rendering
    strategySteps.ts      ← client/marketing can edit copy without touching components
  types/                  ← single source of truth for all TS interfaces
    index.ts
  styles/                 ← global CSS (variables, resets, keyframes)
    global.css
  App.tsx                 ← root component
  main.tsx                ← React DOM mount + global CSS import
```

**Why this structure**:
- Feature folders (`StrategyFlow/`) group related components
- Generic UI (`ui/`) lives separately for reuse
- Data and services are decoupled → easy to swap backends or content sources
- All types in one file = easier refactoring and type consistency checks

---

## 8. Brand Alignment

**Primary Color**: Teal `#00C9A7` (not purple, not generic blue)
- Logo color
- All CTAs ("Get a Demo", "Book My Audit Call")
- Progress dots (active state)
- Progress bar gradient start
- Accent borders on cards

**Typography**: Space Grotesk (headings) + Inter (body)
- Matches website already deployed
- Bold, tight letter-spacing for headings
- Light line-height for visual rhythm

**Dark Mode Only**
- Background: `#0A0A0A` — exact match to website
- Surface: `#111318` — card backgrounds
- No light mode artifacts; brand is dark/premium aesthetic

---

## 9. When & Why This Works

**This architecture is optimal for**:
- A single-page "how-it-works" flow section (not a full app)
- 5–10 sequential items with progressive disclosure
- Rich animations but lightweight JS bundles
- Backend API for lead capture (simple one endpoint)

**If requirements changed to**:
- 50+ steps → would add virtualization (react-window)
- Multiple sections with complex state → would introduce Redux/Zustand
- Micro-frontends → would export components as Web Components
- Mobile app → would port to React Native, preserve component logic

---

## 10. Testing Strategy (if applicable)

- **Unit**: Test hooks (`useIntersectionObserver`, `useScrollProgress`) in isolation
- **Integration**: Snapshot tests for component rendering with various props
- **E2E**: Scroll through the page, click modal, submit form → check API call
- **Visual**: Screenshot tests to catch CSS regressions

- All types enforce correctness; `npm run type-check` catches bugs early
- No `any` types in the codebase; strict mode enabled

---

## Summary

This is a **lean, purposeful architecture**. Every component, hook, and style decision is tied to the SniperThink brand and the narrative flow of the "Internet → Intelligence → Automation → Acceleration" story. The tech stack (React + Framer Motion + plain CSS) is proven and lightweight. The state management is explicit (no magic). And the result is a smooth, delightful scroll experience that converts.
