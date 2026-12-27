import { createContext } from "react";

export type OwnerDeviceState = {
  ready: boolean;
  active: boolean;
};

export const OwnerDeviceContext = createContext<OwnerDeviceState>({
  ready: false,
  active: false,
});
