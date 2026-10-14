import type { ModuleInterface } from "@creit.tech/stellar-wallets-kit";

/**
 * ponytail: the kit races isAvailable() against 500 ms on every openModal, but Freighter's probe is a postMessage
 * round trip (2 s timeout) that runs past 500 ms while its extension worker wakes, so it flickers "Not available".
 * Share one probe and keep a yes for the session; a no is re-probed next time. Kit v2 is the real fix (breaking API).
 */
export function stickyAvailability(mod: ModuleInterface): ModuleInterface {
  const probe = mod.isAvailable.bind(mod);
  let known: Promise<boolean> | undefined;
  mod.isAvailable = () =>
    (known ??= probe()
      .catch(() => false)
      .then((ok) => {
        if (!ok) known = undefined;
        return ok;
      }));
  return mod;
}
