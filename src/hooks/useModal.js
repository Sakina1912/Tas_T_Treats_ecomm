import useEscapeKey from "./useEscapeKey";
import useFocusOnOpen from "./useFocusOnOpen";
import useLockScroll from "./useLockScroll";

const useModal = (onClose) => {
  useEscapeKey(onClose);
  useLockScroll();
  const focusRef = useFocusOnOpen();
  return focusRef; //pass the reff on to the component
};

export default useModal;
