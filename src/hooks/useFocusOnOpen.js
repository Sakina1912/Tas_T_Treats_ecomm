import { useEffect, useRef } from "react";

const useFocusOnOpen = () => {
  //tab button focus on x when modal is open and goes back to card product when modal is closed
  const ref = useRef(null);
  useEffect(() => {
    const focusElement = document.activeElement;
    ref.current.focus();
    return () => {
      focusElement.focus();
    };
  }, []);
  return ref;
};

export default useFocusOnOpen;
