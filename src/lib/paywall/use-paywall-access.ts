import { useContext } from "react";
import { OwnerDeviceContext, type OwnerDeviceState } from "./owner-device-context";

export function useOwnerDevice(): OwnerDeviceState {
  return useContext(OwnerDeviceContext);
}

export function usePaywallAccess(entitled: boolean): OwnerDeviceState & { unlocked: boolean } {
  const owner = useOwnerDevice();
  return {
    ready: owner.ready,
    active: owner.active,
    unlocked: entitled || owner.active,
  };
}
