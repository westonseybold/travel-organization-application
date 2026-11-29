import { useRef, useState, type ComponentRef } from 'react';
import { useWindowDimensions, type View } from 'react-native';
import { useSession } from '@/shared/hooks/useSession.hook';

/** Gap between the icon and the menu, in px. */
const MENU_OFFSET = 8;

/**
 * Open/close state for the profile menu, its position (measured from the icon so it opens
 * right under it), what to show about the user, and sign out.
 */
export function useProfileMenu() {
  const { user, signOut } = useSession();
  const triggerRef = useRef<ComponentRef<typeof View>>(null);
  const { width: windowWidth } = useWindowDimensions();
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  // Username accounts have an internal Firebase address (<name>@users.<domain>), which isn't
  // worth showing. For Google accounts, show the email under the name.
  const isUsernameAccount = /@users\./.test(user.email);
  const displayName = user.name || user.email;

  return {
    triggerRef,
    initial: displayName.charAt(0).toUpperCase() || '?',
    displayName,
    detail: isUsernameAccount ? 'Username account' : user.name ? user.email : '',
    isOpen: anchor !== null,
    anchor,
    open: () =>
      triggerRef.current?.measureInWindow((x, y, width, height) =>
        setAnchor({ top: y + height + MENU_OFFSET, right: Math.max(windowWidth - (x + width), MENU_OFFSET) }),
      ),
    close: () => setAnchor(null),
    signOut: async () => {
      setSigningOut(true);
      await signOut(); // SessionGate swaps to the login page; this component unmounts
    },
    signingOut,
  };
}
