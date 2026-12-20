/** App Store facts. The app is not live yet: no link anywhere until APP_LIVE is true. */
export const APP_STORE_ID = "6849658986";
export const APP_LIVE = false;

export function appStoreUrl(id: string = APP_STORE_ID): string {
  return `https://apps.apple.com/app/id${id}`;
}
