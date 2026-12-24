import { useEffect } from "react";

const useLockScroll = () => {
  //stop the scrolling of the back page when modal is open
  useEffect(() => {
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);
};

export default useLockScroll;
