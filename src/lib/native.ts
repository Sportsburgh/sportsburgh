import { Capacitor } from "@capacitor/core";

export function isNativePlatform() {
  if (typeof window === "undefined") return false;
  return Capacitor.isNativePlatform();
}

export function isNativeIos() {
  if (typeof window === "undefined") return false;
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "ios";
}

export function isIosSpaBuild() {
  return import.meta.env.VITE_IOS_SPA === "1";
}

export function shouldLoadLiveDeskOnDevice() {
  return isIosSpaBuild() || isNativePlatform();
}
