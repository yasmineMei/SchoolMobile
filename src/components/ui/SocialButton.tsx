// ============================================================
// components/ui/SocialButton.tsx : bouton rond de connexion sociale (DÉCORATIF)
// ============================================================
// Google / Instagram / Twitter, comme dans Fineed. Aucun service n'est branché :
// `onPress` est facultatif (le parent peut par exemple afficher un message).
import { IconButton } from './IconButton';
import type { IconName } from '@/types';

type Props = { icon: IconName; name: string; onPress?: () => void };

export function SocialButton({ icon, name, onPress }: Props) {
  return (
    <IconButton
      icon={icon}
      accessibilityLabel={`Continuer avec ${name}`}
      onPress={onPress}
      size={56}
    />
  );
}
