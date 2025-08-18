import { useEffect } from "react";

export function useLockBodyScroll(isOpen: boolean) {
  useEffect(() => {
    // const scrollBarCompensation = window.innerWidth - document.body.offsetWidth;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      // document.body.style.paddingRight = `${scrollBarCompensation}px`;
    } else {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "";
    }

    return () => {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "";
    };
  }, [isOpen]);
}
