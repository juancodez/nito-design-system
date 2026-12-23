/** What the components with a typed filter share: Combobox, MultiSelect, CommandPalette. */

/** "Müller" is found by "mull". */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export const matching = <T extends { label: string; keywords?: string }>(items: T[], text: string | null) =>
  text?.trim() ? items.filter((o) => plain(`${o.label} ${o.keywords ?? ""}`).includes(plain(text.trim()))) : items;

export const firstEnabled = (items: { disabled?: boolean }[]) => items.findIndex((o) => !o.disabled);

/** The next item that can be chosen, wrapping at the ends. */
export const move = (items: { disabled?: boolean }[], from: number, dir: 1 | -1) => {
  let i = from;
  for (let n = items.length; n > 0; n--) {
    i = (i + dir + items.length) % items.length;
    if (!items[i].disabled) return i;
  }
  return from;
};
