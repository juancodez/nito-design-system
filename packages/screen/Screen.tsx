import { createElement, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import * as Nito from "../react";
import { checkScreen, type Content, type Problem, type ScreenNode, type ScreenSpec } from "./check.mjs";
import rules from "./rules.json";

type Row = Record<string, string | number>;
type BadgeVariant = "neutral" | "success" | "warning" | "danger";
interface Column { key: string; header: string; align?: "start" | "center" | "end"; badge?: Record<string, BadgeVariant> }

export interface ScreenProps {
  /** A screen as JSON, for example from a model. Nothing of it renders until it passes every rule. */
  screen: unknown;
  /** Data this person may see, by name. Each lists its fields: a field that is not listed cannot be shown. */
  data?: Record<string, { fields: string[]; rows: Row[] }>;
  /** What the screen may do, by name. */
  actions?: Record<string, () => void>;
  /** Called with the reasons when a screen is refused, so the product can ask for a better one. */
  onRefuse?: (problems: Problem[]) => void;
}

const NOTHING = {};
const KIND = (rules as Record<string, { props: Record<string, { type: string }> }>);

/** Shows a screen that is written as JSON, after checking it. Prototype: see ADR 020. */
export function Screen({ screen, data = NOTHING, actions = NOTHING, onRefuse }: ScreenProps) {
  const [picked, setPicked] = useState<Record<string, string>>({});
  const problems = useMemo(
    () => checkScreen(screen, rules, { data: Object.fromEntries(Object.entries(data).map(([k, d]) => [k, d.fields])), actions: Object.keys(actions) }),
    [screen, data, actions],
  );
  const reasons = JSON.stringify(problems); // the same reasons are reported once, even when the product passes new objects
  useEffect(() => {
    if (reasons !== "[]") onRefuse?.(JSON.parse(reasons));
  }, [reasons]); // eslint-disable-line react-hooks/exhaustive-deps

  if (problems.length) {
    return (
      <Nito.Notice variant="danger" title="This screen was not shown">
        <ul>{problems.map((p, i) => <li key={i}>{p.what} ({p.at}): {p.fix}.</li>)}</ul>
      </Nito.Notice>
    );
  }

  const show = (c: Content, key?: number): ReactNode => (typeof c === "object" ? element(c, key) : c);
  const all = (c: unknown): ReactNode => (Array.isArray(c) ? c.map((x, i) => show(x, i)) : show(c as Content));
  const element = ({ type, props = {}, children, on = {}, bind, filter }: ScreenNode, key?: number): ReactNode => {
    const given: Record<string, unknown> = { key };
    for (const [name, value] of Object.entries(props)) given[name] = KIND[type].props[name].type === "node" ? all(value) : value;
    for (const [event, action] of Object.entries(on)) given[event] = () => actions[action]();
    if (bind) {
      const rows = data[bind].rows.filter((row) => Object.entries(picked).every(([id, value]) => {
        const [from, field] = id.split("/");
        return from !== bind || value === "all" || String(row[field]) === value;
      }));
      given.rows = rows;
      given.rowKey = (_: Row, i: number) => i;
      given.columns = (props.columns as Column[]).map(({ badge, ...c }) => ({
        ...c,
        cell: (row: Row) => (badge ? <Nito.Badge variant={badge[row[c.key]] ?? "neutral"}>{row[c.key]}</Nito.Badge> : row[c.key]),
      }));
    }
    if (filter) {
      const id = `${filter.data}/${filter.field}`;
      given.value = picked[id] ?? "all";
      given.onChange = (value: string) => setPicked((p) => ({ ...p, [id]: value }));
    }
    const component = (Nito as unknown as Record<string, ComponentType<Record<string, unknown>>>)[type];
    return children === undefined ? createElement(component, given) : createElement(component, given, all(children));
  };
  return <>{element((screen as ScreenSpec).root)}</>;
}
