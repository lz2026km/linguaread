import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * Local state that follows its prop whenever the prop changes.
 *
 * Components such as BilingualSplit, ProfileEditor and ReadAlong initialise
 * useState from a prop and then never react to prop updates.  They live in
 * directories owned by other agents, so this shared hook is provided for them
 * to adopt (or for new components to use directly).
 */
export function useSyncedState<T>(propValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState(propValue);

  useEffect(() => {
    setValue(propValue);
  }, [propValue]);

  return [value, setValue];
}

export default useSyncedState;
