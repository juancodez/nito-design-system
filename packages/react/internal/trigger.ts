import { cloneElement, version, type ReactElement, type Ref, type RefObject } from "react";

export const mergeRefs = <T,>(...refs: (Ref<T> | undefined)[]) => (node: T | null) => {
  for (const ref of refs) {
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as { current: T | null }).current = node;
  }
};

/** The ref the consumer put on an element. React 19 moved it into the props, and each version warns about the other's place. */
export const refOf = (element: ReactElement<any>): Ref<HTMLElement> | undefined =>
  parseInt(version, 10) >= 19 ? element.props.ref : (element as unknown as { ref?: Ref<HTMLElement> }).ref;

/** Gives the consumer's own Button the wiring of the panel it opens. Nito's buttons say onPress, native ones onClick. */
export function renderTrigger(trigger: ReactElement<any>, ref: RefObject<HTMLElement | null>, onPress: () => void, props: Record<string, unknown>) {
  const press = typeof trigger.type === "string" ? "onClick" : "onPress";
  const own = trigger.props[press];
  return cloneElement(trigger, {
    ...props,
    ref: mergeRefs(refOf(trigger), ref),
    [press]: (e: unknown) => (own?.(e), onPress()),
  });
}
