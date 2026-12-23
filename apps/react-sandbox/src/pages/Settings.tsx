import { useState, type FormEvent } from "react";
import { Button, Divider, FormField, Heading, Input, SegmentedControl, Stack, Switch, Text, TextArea, useToast } from "@nito/react";
import type { Preferences } from "../App";

export function Settings({ prefs, setPrefs }: { prefs: Preferences; setPrefs: (p: Preferences) => void }) {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const save = (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => { setSaving(false); toast({ kind: "success", title: "Billing details saved" }); }, 600); // stands in for a server
  };

  return (
    <>
      <Heading level={1} tabIndex={-1}>Settings</Heading>
      <Stack gap={6}>
        <section className="setting">
          <Stack gap={1}><Heading size="m">Display</Heading><Text size="s" dim>Changes apply right away.</Text></Stack>
          <Stack align="start">
            <FormField label="Theme">
              <SegmentedControl value={prefs.theme} onChange={(v) => setPrefs({ ...prefs, theme: v as Preferences["theme"] })} options={[{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }]} />
            </FormField>
            <FormField label="Density">
              <SegmentedControl value={prefs.density} onChange={(v) => setPrefs({ ...prefs, density: v as Preferences["density"] })} options={[{ value: "compact", label: "Compact" }, { value: "default", label: "Standard" }, { value: "spacious", label: "Spacious" }]} />
            </FormField>
          </Stack>
        </section>
        <Divider />
        <section className="setting">
          <Stack gap={1}><Heading size="m">Email me when</Heading><Text size="s" dim>We never send more than one a day.</Text></Stack>
          <Stack align="start">
            <Switch defaultChecked>Something needs my approval</Switch>
            <Switch defaultChecked>An invoice is due in a week</Switch>
            <Switch>New files are added</Switch>
          </Stack>
        </section>
        <Divider />
        <section className="setting">
          <Stack gap={1}><Heading size="m">Billing</Heading><Text size="s" dim>Printed on every new invoice.</Text></Stack>
          <Stack as="form" onSubmit={save}>
            <FormField label="Company"><Input defaultValue="Harbour Authority" /></FormField>
            <FormField label="Address"><TextArea rows={3} defaultValue={"Pier 4\n20457 Hamburg"} /></FormField>
            <div><Button type="submit" loading={saving}>Save billing details</Button></div>
          </Stack>
        </section>
      </Stack>
    </>
  );
}
