/**
 * Which account the progress in this browser belongs to. Nothing is saved to the cloud unless the
 * signed-in account matches, so one student's progress cannot reach another student's account.
 */
export const DATA_OWNER_KEY = "dreampath-owner";

function readStoredOwner(): string | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage.getItem(DATA_OWNER_KEY);
  } catch {
    return null;
  }
}

// Held in memory, read when the page loads (as the stores are). If another tab signs in someone
// else, this tab still knows whose data it is holding.
let owner: string | null = readStoredOwner();

export function getDataOwner(): string | null {
  return owner;
}

export function setDataOwner(userId: string | null): void {
  owner = userId;
  try {
    if (userId) window.localStorage.setItem(DATA_OWNER_KEY, userId);
    else window.localStorage.removeItem(DATA_OWNER_KEY);
  } catch {
    // Storage is blocked; the in-memory owner still protects this page.
  }
}
