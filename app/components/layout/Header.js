"use client";
import { useEffect, useState } from "react";
import HeaderDesktop from "./HeaderDesktop";
import HeaderMobile from "./HeaderMobile";

// Breakpoint exclusivo para teléfonos móviles (< 640px).
// Las tablets (>= 640px) y escritorios usan HeaderDesktop con auto-escalado en tiempo real.
const MOBILE_BREAKPOINT = 640;

export default function Header({ user }) {
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(true);

  useEffect(() => {
    const checkScreen = () =>
      setIsDesktopOrTablet(window.innerWidth >= MOBILE_BREAKPOINT);

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return isDesktopOrTablet ? (
    <HeaderDesktop user={user} />
  ) : (
    <HeaderMobile user={user} />
  );
}
