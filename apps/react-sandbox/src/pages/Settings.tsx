import { useState, type FormEvent } from "react";
import { Button, Divider, FormField, Input, Radio, RadioGroup, Switch, TextArea, useToast } from "@nito/react";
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
      <h1 tabIndex={-1}>Settings</h1>
      <div className="stack-l">
        <section className="setting">
          <div><h2>Display</h2><p>Changes apply right away.</p></div>
          <div className="stack">
            <FormField label="Theme">
              <RadioGroup orientation="horizontal" value={prefs.theme} onChange={(v) => setPrefs({ ...prefs, theme: v as Preferences["theme"] })}>
                <Radio value="dark">Dark</Radio>
                <Radio value="light">Light</Radio>
              </RadioGroup>
            </FormField>
            <FormField label="Density">
              <RadioGroup orientation="horizontal" value={prefs.density} onChange={(v) => setPrefs({ ...prefs, density: v as Preferences["density"] })}>
                <Radio value="compact">Compact</Radio>
                <Radio value="default">Standard</Radio>
                <Radio value="spacious">Spacious</Radio>
              </RadioGroup>
            </FormField>
          </div>
        </section>
        <Divider />
        <section className="setting">
          <div><h2>Email me when</h2><p>We never send more than one a day.</p></div>
          <div className="stack">
            <Switch defaultChecked>Something needs my approval</Switch>
            <Switch defaultChecked>An invoice is due in a week</Switch>
            <Switch>New files are added</Switch>
          </div>
        </section>
        <Divider />
        <section className="setting">
          <div><h2>Billing</h2><p>Printed on every new invoice.</p></div>
          <form className="stack" onSubmit={save}>
            <FormField label="Company"><Input defaultValue="Harbour Authority" /></FormField>
            <FormField label="Address"><TextArea rows={3} defaultValue={"Pier 4\n20457 Hamburg"} /></FormField>
            <div><Button type="submit" loading={saving}>Save billing details</Button></div>
          </form>
        </section>
      </div>
    </>
  );
}
