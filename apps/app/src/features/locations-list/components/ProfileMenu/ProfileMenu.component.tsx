import { ActivityIndicator, Modal, Pressable, Text, View } from 'react-native';
import { colors } from '@/shared/theme/theme';
import { styles } from './ProfileMenu.styles';
import { useProfileMenu } from './useProfileMenu.hook';

/**
 * Round profile icon (the signed-in user's initial). Pressing it opens a small menu
 * anchored under the icon with who's signed in and a Sign out option.
 */
export function ProfileMenu() {
  const { triggerRef, initial, displayName, detail, isOpen, anchor, open, close, signOut, signingOut } =
    useProfileMenu();

  return (
    <>
      <Pressable
        ref={triggerRef}
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={`Account menu for ${displayName}`}
        style={({ pressed }) => [styles.avatar, pressed && styles.avatarPressed]}
      >
        <Text style={styles.avatarText}>{initial}</Text>
      </Pressable>

      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={close}>
        {/* Clicking anywhere outside the menu closes it. */}
        <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Close account menu">
          <Pressable style={[styles.menu, anchor]} onPress={(e) => e.stopPropagation()}>
            <View style={styles.identity}>
              <View style={[styles.avatar, styles.avatarLarge]}>
                <Text style={[styles.avatarText, styles.avatarTextLarge]}>{initial}</Text>
              </View>
              <View style={styles.identityText}>
                <Text style={styles.signedInAs}>Signed in as</Text>
                <Text style={styles.name} numberOfLines={1}>
                  {displayName}
                </Text>
                {!!detail && (
                  <Text style={styles.detail} numberOfLines={1}>
                    {detail}
                  </Text>
                )}
              </View>
            </View>
            <View style={styles.divider} />
            <Pressable
              onPress={signOut}
              disabled={signingOut}
              accessibilityRole="button"
              style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
                styles.item,
                (pressed || hovered) && styles.itemActive,
              ]}
            >
              {signingOut ? (
                <ActivityIndicator color={colors.cream} />
              ) : (
                <Text style={styles.itemText}>Sign out</Text>
              )}
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
