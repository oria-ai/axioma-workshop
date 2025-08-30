import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function usePreserveScroll() {
  const location = useLocation();

  useEffect(() => {
    // Force scroll to top immediately when location changes
    window.scrollTo({
      top: 0,
      behavior: 'auto' // Use 'auto' instead of 'smooth' to avoid animation issues
    });
  }, [location.pathname, location.search]); // Also trigger on search changes for bot switching
} 