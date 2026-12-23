import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabList, Tab, TabPanel } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Primitives/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Tabs with WAI-ARIA tablist pattern. Arrow keys cycle, Home/End jump to ends. Selected tab paints the gold metallic." }}},
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <div style={{ inlineSize: "min(500px, 100vw - 2rem)" }}>
      <Tabs defaultValue="account">
        <TabList aria-label="Settings">
          <Tab value="account">Account</Tab>
          <Tab value="notifications">Notifications</Tab>
          <Tab value="billing">Billing</Tab>
          <Tab value="danger" disabled>Danger zone</Tab>
        </TabList>
        <TabPanel value="account">Your account settings — name, email, password.</TabPanel>
        <TabPanel value="notifications">Push, email, in-app notification preferences.</TabPanel>
        <TabPanel value="billing">Your invoices, plan, payment method.</TabPanel>
        <TabPanel value="danger">Delete account.</TabPanel>
      </Tabs>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ inlineSize: "min(600px, 100vw - 2rem)" }}>
      <Tabs defaultValue="profile" orientation="vertical">
        <TabList aria-label="User">
          <Tab value="profile">Profile</Tab>
          <Tab value="security">Security</Tab>
          <Tab value="team">Team</Tab>
          <Tab value="api">API keys</Tab>
        </TabList>
        <TabPanel value="profile">Profile content.</TabPanel>
        <TabPanel value="security">Security content.</TabPanel>
        <TabPanel value="team">Team content.</TabPanel>
        <TabPanel value="api">API keys content.</TabPanel>
      </Tabs>
    </div>
  ),
};
