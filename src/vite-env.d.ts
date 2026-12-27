/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OWNER_DEVICE_IDS?: string;
  readonly VITE_OWNER_TOKEN_HASH?: string;
  readonly VITE_IOS_SPA?: string;
  readonly VITE_LIVE_API_BASE?: string;
  readonly VITE_TICKET_PRODUCT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
