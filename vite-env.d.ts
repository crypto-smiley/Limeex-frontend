/// <reference types="vite/client" />

interface ImportMetaEnv {
  VITE_API_URL: string;
  // add other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}