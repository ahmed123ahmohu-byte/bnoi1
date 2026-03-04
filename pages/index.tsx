import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ChatScreen } from "../components/ChatScreen";
import { IntroScreen } from "../components/IntroScreen";
import { LoginScreen } from "../components/LoginScreen";
import { useNexaStore } from "../hooks/useNexaStore";

type Stage = "intro" | "login" | "chat";

export default function HomePage() {
  const { hydrate, introDone, isLoggedIn, setIntroDone, setLoggedIn, setUserName } = useNexaStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    hydrate();
    setMounted(true);
  }, [hydrate]);

  const stage: Stage = useMemo(() => {
    if (!introDone) return "intro";
    if (!isLoggedIn) return "login";
    return "chat";
  }, [introDone, isLoggedIn]);

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={stage}
        initial={{ opacity: 0, filter: "blur(8px)", x: 10 }}
        animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
        exit={{ opacity: 0, filter: "blur(8px)", x: -10 }}
        transition={{ duration: 0.5 }}
      >
        {stage === "intro" && <IntroScreen onStart={() => setIntroDone(true)} />}
        {stage === "login" && (
          <LoginScreen
            onLogin={(name) => {
              setUserName(name);
              setLoggedIn(true);
            }}
          />
        )}
        {stage === "chat" && <ChatScreen />}
      </motion.main>
    </AnimatePresence>
  );
}
