import { useState, type FormEvent } from "react";
import { Button, Card, Checkbox, FormField, Input } from "@nito/react";

export function SignIn({ onSignIn }: { onSignIn: () => void }) {
  const [email, setEmail] = useState("ines@harbour.example");
  const [code, setCode] = useState("HARBOUR-26");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const errors = {
    email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Enter an email address, like ines@harbour.example.",
    code: code.trim() ? undefined : "Enter the access code from your invitation.",
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (errors.email || errors.code) {
      e.currentTarget.querySelector<HTMLInputElement>(errors.email ? "[type=email]" : "[name=code]")?.focus();
      return;
    }
    setBusy(true);
    setTimeout(onSignIn, 600); // stands in for a server
  };

  return (
    <main className="signin">
      <div className="signin-inner">
        <p className="brand"><span className="brand-dot" aria-hidden="true" />Marea</p>
        <h1>See where your projects stand</h1>
        <Card>
          <form className="stack" noValidate onSubmit={submit}>
            <FormField label="Email" required error={tried && errors.email}>
              <Input type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormField>
            <FormField label="Access code" required hint="It's in your invitation." error={tried && errors.code}>
              <Input name="code" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} />
            </FormField>
            <Checkbox defaultChecked>Keep me signed in on this device</Checkbox>
            <Button type="submit" fullWidth loading={busy}>Sign in</Button>
          </form>
        </Card>
        <p className="foot">This is a demo. Any email and code work, and nothing is sent.</p>
      </div>
    </main>
  );
}
