import { createContext, useContext } from "react";

export const SignalContext = createContext({
  intensity: 1,
  setIntensity: (_n: number) => {},
  ready: false,
  setReady: (_v: boolean) => {},
});

export function useSignal() {
  return useContext(SignalContext);
}
