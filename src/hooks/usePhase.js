// import { useState, useEffect } from 'react';
// import { getCurrentPhase } from '../utils/deadlines';

// export function usePhase() {
//   const [phase, setPhase] = useState(getCurrentPhase());

//   useEffect(() => {
//     // Check phase every minute
//     const interval = setInterval(() => {
//       setPhase(getCurrentPhase());
//     }, 60000);

//     return () => clearInterval(interval);
//   }, []);

//   return phase;
// }

import { useState, useEffect } from 'react';
import { getCurrentPhase } from '../utils/deadlines';

export function usePhase() {
  const [phase, setPhase] = useState(getCurrentPhase());

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(getCurrentPhase());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return phase;
}