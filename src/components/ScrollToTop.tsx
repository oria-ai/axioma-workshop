import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // Scroll to top when pathname or search params change
    window.scrollTo({
      top: 0,
      behavior: 'auto' // Use 'auto' instead of 'smooth' to avoid animation issues
    });
  }, [pathname, search]); // Also trigger on search changes for bot switching

  return null;
}
