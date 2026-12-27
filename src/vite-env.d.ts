/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OWNER_DEVICE_IDS?: string;
  readonly VITE_OWNER_TOKEN_HASH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
