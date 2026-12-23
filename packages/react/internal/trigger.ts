import { cloneElement, type ReactElement, type Ref, type RefObject } from "react";

export const mergeRefs = <T,>(...refs: (Ref<T> | undefined)[]) => (node: T | null) => {
  for (const ref of refs) {
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as { current: T | null }).current = node;
  }
};

/** Gives the consumer's own Button the wiring of the panel it opens. Nito's buttons say onPress, native ones onClick. */
export function renderTrigger(trigger: ReactElement, ref: RefObject<HTMLElement>, onPress: () => void, props: Record<string, unknown>) {
  const press = typeof trigger.type === "string" ? "onClick" : "onPress";
  const own = trigger.props[press];
  return cloneElement(trigger, {
    ...props,
    ref: mergeRefs((trigger as unknown as { ref?: Ref<HTMLElement> }).ref, ref),
    [press]: (e: unknown) => (own?.(e), onPress()),
  });
}
