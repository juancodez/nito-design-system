import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: [
    "../../../packages/react/**/*.stories.@(ts|tsx|mdx)",
    "../../../packages/react/**/*.mdx",
  ],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
  async viteFinal(config) {
    // ponytail: force React plugin to automatic runtime so components and stories don't need `import React` boilerplate.
    // Without this, @storybook/react-vite on Windows + Vite 5 was leaving JSX compiled in classic runtime, producing "React is not defined".
    const { default: react } = await import("@vitejs/plugin-react");
    config.plugins = (config.plugins ?? []).filter((p: any) => {
      const n = p?.name ?? "";
      return !n.startsWith("vite:react");
    });
    config.plugins.push(react({ jsxRuntime: "automatic" }));
    return config;
  },
};

export default config;
