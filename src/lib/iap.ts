import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import { isNativeIos } from "./native";

export const TICKET_PRODUCT_ID =
  (import.meta.env.VITE_TICKET_PRODUCT_ID ?? "").trim() || "com.sportsburgh.desk.ticket.monthly";

export type StoreProduct = {
  id: string;
  displayName: string;
  description: string;
  displayPrice: string;
  price: number;
};

export type PurchaseStatus = "purchased" | "cancelled" | "pending" | "restored" | "none";

type StoreKitPlugin = {
  getProducts(options: { productIds: string[] }): Promise<{ products: StoreProduct[] }>;
  purchase(options: { productId: string }): Promise<{ status: PurchaseStatus; productId?: string }>;
  restore(): Promise<{ status: PurchaseStatus; productIds: string[] }>;
  getEntitlements(): Promise<{ productIds: string[] }>;
  addListener(
    eventName: "entitlementsChanged",
    listener: (event: { productIds: string[] }) => void,
  ): Promise<PluginListenerHandle>;
};

const StoreKit = registerPlugin<StoreKitPlugin>("StoreKit");

export function canUseStoreKit() {
  return isNativeIos() && Capacitor.isPluginAvailable("StoreKit");
}

export async function fetchTicketProduct(): Promise<StoreProduct | null> {
  if (!canUseStoreKit()) return null;
  const { products } = await StoreKit.getProducts({ productIds: [TICKET_PRODUCT_ID] });
  return products.find((product) => product.id === TICKET_PRODUCT_ID) ?? products[0] ?? null;
}

export async function purchaseTicket(): Promise<PurchaseStatus> {
  const result = await StoreKit.purchase({ productId: TICKET_PRODUCT_ID });
  return result.status;
}

export async function restoreTicketPurchases(): Promise<boolean> {
  const result = await StoreKit.restore();
  return result.productIds.includes(TICKET_PRODUCT_ID);
}

export async function hasTicketEntitlement(): Promise<boolean> {
  if (!canUseStoreKit()) return false;
  const { productIds } = await StoreKit.getEntitlements();
  return productIds.includes(TICKET_PRODUCT_ID);
}

export async function listenForTicketEntitlements(
  onChange: (entitled: boolean) => void,
): Promise<PluginListenerHandle | null> {
  if (!canUseStoreKit()) return null;
  return StoreKit.addListener("entitlementsChanged", (event) => {
    onChange(event.productIds.includes(TICKET_PRODUCT_ID));
  });
}
