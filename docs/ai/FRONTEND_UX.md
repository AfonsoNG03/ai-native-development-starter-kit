# Product and interface verification

Use this guide for a new screen or a meaningful interaction change. Start with the user's task, information they need, success signal and likely recovery. A screen acceptance example should name the actor, starting state, action and observable result. Compare alternative navigation or interaction designs when the choice affects the task substantially.

For substantial UI work, record the existing screen or approved reference, token source, interaction states and relevant platform differences in the feature brief before implementation. Use the actual product's established patterns as design context. If a baseline is missing, choose a small reversible convention and record it for review. Resolve conflicting references with the product owner before treating either as accepted. Share business rules and semantic tokens where useful, while keeping platform-specific components when their interactions differ.

## Design and implement

| Concern | Operational expectation |
| --- | --- |
| Information architecture | Give each screen a clear purpose, navigation labels and a predictable way back. Preserve URLs or deep links where users share or return to a state. |
| Visual hierarchy | Prioritize the primary action and readable content. Use a small set of semantic tokens for color, spacing, type and status. Reuse an accessible component when its interaction matches. |
| State | Specify loading, empty, success, error and recovery states before styling. Keep existing input when retrying is safe. Announce asynchronous results appropriately. |
| Forms | Associate labels, descriptions and errors with controls. Preserve valid input after a failed submission. Move focus deliberately after validation or navigation. Prevent accidental repeated writes. |
| Responsive web | Check a narrow and wide viewport and intermediate widths where content changes. Verify long text, zoom, wrapping and scroll behavior. Use semantic HTML and keyboard-operable controls. |
| Native mobile | Verify touch targets, safe areas, large text, keyboard avoidance, back behavior and gestures. Test permission denial and background/resume when involved. Respect each platform's navigation and accessibility conventions. |
| Perceived responsiveness | Keep feedback tied to real operation state. Profile realistic release builds before optimizing. Bound skeletons, spinners and motion to what the operation and user preferences require. |

Use React effects for external synchronization. Represent coupled asynchronous states with a reducer or explicit transitions when that removes impossible combinations. Cancel or supersede stale reads, clean up timers and subscriptions, and avoid unbounded retries. An aborted client request can still have produced a server write. Reconcile uncertain outcomes with operation identity and server state. [React effects](https://react.dev/learn/you-might-not-need-an-effect)

## Verify the rendered result

1. Run the documented production build and serve or launch that candidate. Record the commit, platform and fixture.
2. Drive the primary journey and recovery through semantic roles and names. Inspect runtime errors, console warnings and failed requests. Treat an expected denied response separately from an unexpected fault.
3. Check focus order, visible focus, labels, contrast, keyboard use and text scaling. Use automated accessibility checks when the application supports them, and retain screen-reader and meaning review.
4. Capture relevant loading, empty and failed states alongside the normal view. For visual comparisons hold browser, OS, fonts and data constant. Review a baseline or intentional change against the accepted design.
5. On native targets record the actual OS, device/simulator and build. Inspect both JavaScript and native logs where relevant. A responsive browser screenshot supplies web evidence.

Playwright is suitable for web journeys and controlled screenshots. Testing Library suits component behavior through accessible interactions. Maestro or another supported native runner can replay device journeys. Agent Device can supply exploratory inspection, gestures and runtime evidence when its device access is authorized. Convert important discoveries into repeatable acceptance checks. Select tools only when a runnable target justifies their dependencies. [Playwright](https://playwright.dev/docs/best-practices) · [Testing Library](https://testing-library.com/docs/guiding-principles/) · [Agent Device](https://github.com/callstack/agent-device)

WCAG 2.2 AA is a useful web target when the product has no stronger requirement. Record the agreed level, supported assistive technology and any outstanding criterion. Automated scans cover a subset of accessibility. Observe a representative user where possible to assess comprehension, usefulness and effort. Keep observed behavior separate from the reviewer's aesthetic preference. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Evidence and completion

Record the acceptance ID, environment, exact command or interaction, result, relevant redacted screenshot/trace and remaining judgment in the work brief. If a browser or device is unavailable, state which journey remains unverified and its owner. Use the [verification matrix](VERIFICATION.md) for conditional CI checks.
