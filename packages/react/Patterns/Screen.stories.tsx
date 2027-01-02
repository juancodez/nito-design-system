import type { Meta, StoryObj } from "@storybook/react";
import { Screen } from "../../screen/Screen";
import employees from "../../screen/examples/employees.screen.json";

const meta: Meta<typeof Screen> = {
  title: "Patterns/Screen from JSON",
  component: Screen,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A prototype (ADR 020). A model writes a screen as JSON. Nito checks it against the contracts and shows it only when every rule passes." } } },
};
export default meta;
type Story = StoryObj<typeof Screen>;

// The rows hold a salary, the fields do not list it: no screen can show it.
const data = {
  employees: {
    fields: ["id", "name", "team", "status"],
    rows: [
      { id: "EMP-204", name: "Linh Tran", team: "Design", status: "Active", salary: 6300 },
      { id: "EMP-211", name: "Minh Pham", team: "Engineering", status: "Active", salary: 7900 },
      { id: "EMP-218", name: "Anna Lee", team: "People", status: "On leave", salary: 5400 },
    ],
  },
};
const actions = { addPerson: () => {} };

export const Shown: Story = { args: { screen: employees, data, actions } };

/** An invented prop, a salary column, two primary buttons, a field without a name and a card inside a card. */
export const Refused: Story = {
  args: {
    data,
    actions,
    screen: {
      screen: "Employees",
      root: {
        type: "Stack",
        children: [
          { type: "Button", props: { tone: "loud" }, children: "Add" },
          { type: "Button", on: { onPress: "deleteEveryone" }, children: "Delete" },
          { type: "Input", props: { placeholder: "Name" } },
          { type: "Card", props: { title: "Team" }, children: { type: "Card", props: { title: "Design" }, children: "4 people" } },
          { type: "Table", bind: "employees", props: { columns: [{ key: "salary", header: "Salary" }] } },
        ],
      },
    },
  },
};
