# ProfileMenu

Round profile icon in the home page header showing the signed-in user's initial. Pressing it opens a small menu anchored under the icon: "Signed in as", the username (or Google name), a detail line ("Username account", or the Google email), and **Sign out**.

## Files

- ProfileMenu.component.tsx: icon + a transparent `Modal`. Clicking the backdrop or pressing Escape/back closes it. Plain React Native, so it works on iOS too.
- useProfileMenu.hook.ts: reads `useSession()`; measures the icon (`measureInWindow`) to place the menu; open/close state; sign out (SessionGate then shows the login page)
- ProfileMenu.styles.ts

## Notes

No props. If another page needs it, move it to `src/shared/components/`.
