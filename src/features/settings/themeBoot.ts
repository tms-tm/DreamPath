/**
 * Runs before the page paints, so a dark theme never flashes light first. Kept as a string because
 * it is placed in the page head as-is.
 */
export const THEME_BOOT_SCRIPT = `try{var c=(JSON.parse(localStorage.getItem("dreampath-settings")||"{}").state||{}).theme||"light";document.documentElement.dataset.theme=c==="dark"||(c==="system"&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}catch(e){}`;
