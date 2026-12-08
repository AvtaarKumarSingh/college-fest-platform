import React, { createContext, useContext, useRef, useState, useCallback, useMemo, useEffect } from "react";
import { EVENT_CATEGORIES } from "../data/eventsData";

/* =====================================================
   AUDIO CONTEXT (/audio.m4a)
   ===================================================== */
interface AudioContextType {
  play: () => void;
  pause: () => void;
  toggle: () => void;
  isPlaying: boolean;
}

const AudioCtx = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, pause, play]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", unlockAndPlay);
      window.removeEventListener("keydown", unlockAndPlay);
    };

    const unlockAndPlay = () => {
      removeUnlockListeners();
      audio.volume = 0.35;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };

    audio.volume = 0.35;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
        window.addEventListener("pointerdown", unlockAndPlay, { once: true });
        window.addEventListener("keydown", unlockAndPlay, { once: true });
      });

    return removeUnlockListeners;
  }, []);

  const value = useMemo(() => ({ play, pause, toggle, isPlaying }), [play, pause, toggle, isPlaying]);

  return (
    <AudioCtx.Provider value={value}>
      <audio ref={audioRef} src="/audio.m4a" loop preload="none" />
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}

/* =====================================================
   EVENT CATEGORY CONTEXT
   ===================================================== */
interface EventCategoryContextType {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  categories: string[];
}

const EventCategoryCtx = createContext<EventCategoryContextType | undefined>(undefined);

export function EventCategoryProvider({ children }: { children: React.ReactNode }) {
  const categories = Object.keys(EVENT_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState<string>("Flagship Events");

  return (
    <EventCategoryCtx.Provider value={{ activeCategory, setActiveCategory, categories }}>
      {children}
    </EventCategoryCtx.Provider>
  );
}

export function useEventCategory() {
  const ctx = useContext(EventCategoryCtx);
  if (!ctx) throw new Error("useEventCategory must be used within EventCategoryProvider");
  return ctx;
}

/* =====================================================
   REGISTRATION & PASS STATE CONTEXT
   ===================================================== */
export interface FestPassRecord {
  passId: string;
  type: "IGNITIA" | "NITRIMUN";
  name: string;
  email: string;
  phone: string;
  institute: string;
  rollNumber: string;
  isNitrStudent: boolean;
  wantsAccommodation: boolean;
  amountPaid: number;
  referralCode: string;
  committee?: string;
  portfolio?: string;
  registeredAt: string;
}

interface RegistrationContextType {
  userEmail: string | null;
  userName: string | null;
  signInDemoUser: (name: string, email: string) => void;
  signOutUser: () => void;
  passRecord: FestPassRecord | null;
  savePassRecord: (record: FestPassRecord) => void;
  clearPassRecord: () => void;
  hasSeenPreloader: boolean;
  markPreloaderSeen: () => void;
}

const RegistrationCtx = createContext<RegistrationContextType | undefined>(undefined);

export function RegistrationProvider({ children }: { children: React.ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem("nu26_user_email");
    } catch {
      return null;
    }
  });

  const [userName, setUserName] = useState<string | null>(() => {
    try {
      return localStorage.getItem("nu26_user_name");
    } catch {
      return null;
    }
  });

  const [passRecord, setPassRecord] = useState<FestPassRecord | null>(() => {
    try {
      const raw = localStorage.getItem("nu26_pass_record");
      return raw ? (JSON.parse(raw) as FestPassRecord) : null;
    } catch {
      return null;
    }
  });

  const [hasSeenPreloader, setHasSeenPreloader] = useState(() => {
    try { return sessionStorage.getItem("nu26_intro_seen") === "true"; }
    catch { return false; }
  });

  const signInDemoUser = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    try {
      localStorage.setItem("nu26_user_name", name);
      localStorage.setItem("nu26_user_email", email);
    } catch {
      // ignore storage errors
    }
  };

  const signOutUser = () => {
    setUserName(null);
    setUserEmail(null);
    try {
      localStorage.removeItem("nu26_user_name");
      localStorage.removeItem("nu26_user_email");
    } catch {
      // ignore
    }
  };

  const savePassRecord = (record: FestPassRecord) => {
    setPassRecord(record);
    try {
      localStorage.setItem("nu26_pass_record", JSON.stringify(record));
    } catch {
      // ignore
    }
  };

  const clearPassRecord = () => {
    setPassRecord(null);
    try {
      localStorage.removeItem("nu26_pass_record");
    } catch {
      // ignore
    }
  };

  const markPreloaderSeen = useCallback(() => {
    setHasSeenPreloader(true);
    try { sessionStorage.setItem("nu26_intro_seen", "true"); }
    catch { /* The intro still works when storage is unavailable. */ }
  }, []);

  return (
    <RegistrationCtx.Provider
      value={{
        userEmail,
        userName,
        signInDemoUser,
        signOutUser,
        passRecord,
        savePassRecord,
        clearPassRecord,
        hasSeenPreloader,
        markPreloaderSeen,
      }}
    >
      {children}
    </RegistrationCtx.Provider>
  );
}

export function useRegistrationState() {
  const ctx = useContext(RegistrationCtx);
  if (!ctx) throw new Error("useRegistrationState must be used within RegistrationProvider");
  return ctx;
}
