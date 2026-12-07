/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_GA_MEASUREMENT_ID?: string;
  readonly PUBLIC_TWITTER_SITE?: string;
  readonly PUBLIC_TWITTER_CREATOR?: string;
  readonly PUBLIC_ORG_SAME_AS?: string;
  readonly PUBLIC_SITE_ORIGIN?: string;
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string;
  readonly INDEXNOW_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}