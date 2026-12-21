import type { Preview } from "@storybook/react";
import { withThemeByDataAttribute } from "@storybook/addon-themes";

/* Load Nito preview tokens so var(--nito-*) resolves in every story.
 * Replace with the generated tokens/variables.css when Style Dictionary lands. */
import "../../../tokens/nito.preview.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "nito-dark",
      values: [
        { name: "nito-dark", value: "#1a1a1f" },
        { name: "nito-light", value: "#f5f5f0" },
        { name: "image-backdrop", value: "linear-gradient(135deg, #2a3a5a, #5a2a6a)" },
      ],
    },
    a11y: {
      config: {
        rules: [
          // Nito targets AAA-minded AA per docs/design/accessibility.md.
          { id: "color-contrast", enabled: true },
        ],
      },
    },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: { dark: "dark", light: "light" },
      defaultTheme: "dark",
      attributeName: "data-theme",
    }),
  ],
};

export default preview;
