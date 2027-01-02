export interface Problem { at: string; what: string; fix: string }
export interface Allow { data?: Record<string, readonly string[]>; actions?: readonly string[] }
export type Content = string | number | ScreenNode;
export interface ScreenNode {
  type: string;
  props?: Record<string, unknown>;
  children?: Content | Content[];
  /** Event name to the name of an action the product offers. */
  on?: Record<string, string>;
  /** Table only: the name of data the product offers. */
  bind?: string;
  /** Select only: narrows every Table bound to this data. The option "all" shows everything. */
  filter?: { data: string; field: string };
}
export interface ScreenSpec { screen: string; root: ScreenNode }
export function checkScreen(screen: unknown, rules: object, allow?: Allow): Problem[];
export function checkComposition(roots: object[], rules: object): Problem[];
