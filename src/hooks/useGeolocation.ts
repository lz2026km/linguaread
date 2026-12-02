import { useState, useEffect, useCallback, useRef } from 'react';

interface GeolocationState {
  position: GeolocationPosition | null;
  coords: {
    latitude: number | null;
    longitude: number | null;
    accuracy: number | null;
    altitude: number | null;
    altitudeAccuracy: number | null;
    heading: number | null;
    speed: number | null;
  };
  timestamp: number | null;
  isSupported: boolean;
  isGranted: boolean;
  isDenied: boolean;
  isLoading: boolean;
  error: GeolocationPositionError | null;
}

interface UseGeolocationOptions extends PositionOptions {
  immediate?: boolean;
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export function useGeolocation(
  options: UseGeolocationOptions = {}
): GeolocationState & {
  getCurrentPosition: () => Promise<GeolocationPosition>;
  watchPosition: () => number;
  clearWatch: (watchId: number) => void;
} {
  const {
    immediate = false,
    enableHighAccuracy = false,
    timeout = 10_000,
    maximumAge = 0,
  } = options;

  const [state, setState] = useState<GeolocationState>({
    position: null,
    coords: {
      latitude: null,
      longitude: null,
      accuracy: null,
      altitude: null,
      altitudeAccuracy: null,
      heading: null,
      speed: null,
    },
    timestamp: null,
    isSupported: typeof navigator !== 'undefined' && 'geolocation' in navigator,
    isGranted: false,
    isDenied: false,
    isLoading: false,
    error: null,
  });

  const watchIdsRef = useRef<number[]>([]);

  const updatePosition = useCallback((position: GeolocationPosition) => {
    setState((prev) => ({
      ...prev,
      position,
      coords: {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        altitude: position.coords.altitude,
        altitudeAccuracy: position.coords.altitudeAccuracy,
        heading: position.coords.heading,
        speed: position.coords.speed,
      },
      timestamp: position.timestamp,
      isGranted: true,
      isDenied: false,
      isLoading: false,
      error: null,
    }));
  }, []);

  const handleError = useCallback((error: GeolocationPositionError) => {
    setState((prev) => ({
      ...prev,
      isLoading: false,
      isDenied: error.code === error.PERMISSION_DENIED,
      error,
    }));
  }, []);

  const getCurrentPosition = useCallback((): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }

      setState((prev) => ({ ...prev, isLoading: true }));

      navigator.geolocation.getCurrentPosition(
        (position) => {
          updatePosition(position);
          resolve(position);
        },
        (error) => {
          handleError(error);
          reject(error);
        },
        { enableHighAccuracy, timeout, maximumAge }
      );
    });
  }, [enableHighAccuracy, timeout, maximumAge, updatePosition, handleError]);

  const watchPosition = useCallback((): number => {
    if (!navigator.geolocation) return -1;

    setState((prev) => ({ ...prev, isLoading: true }));

    const watchId = navigator.geolocation.watchPosition(
      updatePosition,
      handleError,
      { enableHighAccuracy, timeout, maximumAge }
    );

    watchIdsRef.current.push(watchId);
    return watchId;
  }, [enableHighAccuracy, timeout, maximumAge, updatePosition, handleError]);

  const clearWatch = useCallback((watchId: number) => {
    navigator.geolocation?.clearWatch(watchId);
    watchIdsRef.current = watchIdsRef.current.filter((id) => id !== watchId);
  }, []);

  useEffect(() => {
    if (immediate) {
      // handleError already populated the visible `error` state; log here so
      // the rejection is not silently discarded.
      getCurrentPosition().catch((error) => {
        console.error('[useGeolocation] Initial position request failed:', error);
      });
    }

    return () => {
      watchIdsRef.current.forEach((id) => {
        navigator.geolocation?.clearWatch(id);
      });
    };
  }, [immediate, getCurrentPosition]);

  return { ...state, getCurrentPosition, watchPosition, clearWatch };
}

export default useGeolocation;
