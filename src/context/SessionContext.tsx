// ============================================================
// context/SessionContext.tsx : la SESSION de l'élève (onboarding, connexion, profil)
// ============================================================
// Un "Context" React partage des données avec tous les écrans sans les passer de
// composant en composant. Ici : l'onboarding a-t-il été vu ? L'élève est-il connecté ?
// Quelles sont ses informations (modifiables dans « Modifier le profil ») ?
//
// Ces informations sont SAUVEGARDÉES sur le téléphone avec AsyncStorage (un petit
// stockage clé -> texte qui survit à la fermeture de l'app ; localStorage sur le web).
// Il n'y a pas de serveur : la "connexion" accepte tout e-mail valide.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { student as mockStudent } from '@/data/mock';
import type { Student } from '@/types';
import { splitFullName } from '@/utils/format';

const STORAGE_KEY = 'ecoleconnect.session';

// Ce qui est sauvegardé.
type SessionData = {
  hasSeenOnboarding: boolean;
  isLoggedIn: boolean;
  student: Student;
};

// Ce que les écrans peuvent lire et appeler.
type SessionContextValue = SessionData & {
  ready: boolean; // false tant que la session n'a pas été relue depuis le stockage
  completeOnboarding: () => void;
  signIn: (identifier: string) => void; // e-mail ou numéro d'élève
  register: (info: { fullName: string; phone: string }) => void;
  signOut: () => void;
  updateStudent: (changes: Partial<Student>) => void; // Partial = toutes les clés facultatives
};

const DEFAULT_SESSION: SessionData = {
  hasSeenOnboarding: false,
  isLoggedIn: false,
  student: mockStudent,
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionData>(DEFAULT_SESSION);
  const [ready, setReady] = useState(false);

  // Au démarrage : on relit la session sauvegardée (une seule fois, d'où le tableau vide []).
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const saved = JSON.parse(raw) as Partial<SessionData>;
          // On fusionne avec les valeurs par défaut au cas où une clé manquerait.
          setSession({
            ...DEFAULT_SESSION,
            ...saved,
            student: { ...mockStudent, ...saved.student },
          });
        }
      })
      .catch(() => {
        // Stockage illisible : on repart de zéro, sans bloquer l'app.
      })
      .finally(() => setReady(true));
  }, []);

  // Met à jour l'état ET le sauvegarde.
  const save = (update: (prev: SessionData) => SessionData) => {
    setSession((prev) => {
      const next = update(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const value: SessionContextValue = {
    ...session,
    ready,
    completeOnboarding: () => save((s) => ({ ...s, hasSeenOnboarding: true })),
    // L'identifiant peut être un e-mail ou un numéro d'élève : on ne garde que l'e-mail.
    signIn: (identifier) =>
      save((s) => ({
        ...s,
        isLoggedIn: true,
        student: identifier.includes('@')
          ? { ...s.student, email: identifier.trim() }
          : s.student,
      })),
    register: ({ fullName, phone }) =>
      save((s) => ({
        ...s,
        isLoggedIn: true,
        student: { ...s.student, ...splitFullName(fullName), phone },
      })),
    signOut: () => save((s) => ({ ...s, isLoggedIn: false })),
    updateStudent: (changes) => save((s) => ({ ...s, student: { ...s.student, ...changes } })),
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// Hook pour lire la session depuis n'importe quel écran.
export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession doit être utilisé dans <SessionProvider>');
  return ctx;
}
