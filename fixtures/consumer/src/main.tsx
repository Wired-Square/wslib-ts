import "@wired-square/kit/theme.css";
import "@wired-square/kit/kit.css";
import "@wired-square/qr/qr.css";

import { Button, Notice, Refusal as KitRefusal, Row, SchemePicker, ScreenBoundary, Section, Stack, Text, applyScheme } from "@wired-square/kit";
import { Refusal, refusalMessage } from "@wired-square/kit/core";
import { check } from "@wired-square/icons/solid";
import { QrCode } from "@wired-square/qr";
import { createSignal } from "solid-js";
import type { JSX } from "solid-js";
import { render } from "solid-js/web";

applyScheme();

function Refused(): JSX.Element {
  throw new Refusal("Refused through core");
}

function App() {
  const [presses, setPresses] = createSignal(0);
  return (
    <Section title="Kit consumer" actions={<SchemePicker compact />}>
      <Stack gap="md">
        <Notice tone="good">{presses() > 0 && `Pressed ${presses()} times`}</Notice>
        <Row gap="sm">
          <Button tone="primary" onClick={() => setPresses((n) => n + 1)}>
            {check({ class: "fixture-check" })}
            Press
          </Button>
          <Text size="sm" tone="muted" numeric>
            {presses()}
          </Text>
        </Row>
        <QrCode value="https://example.test/" label="Link to the example" />
        <ScreenBoundary pathname={() => "/"}>
          <Refused />
        </ScreenBoundary>
        <Notice tone="warn">{refusalMessage(new KitRefusal("Recognised by core"))}</Notice>
      </Stack>
    </Section>
  );
}

render(() => <App />, document.getElementById("app")!);
