import type { Preview } from "@storybook/react-vite";
import { ToastProvider } from "@bumpist/ui";
import "./styles.css";

// Theme, mode and profile come from the toolbar and are set on <html>, as an app does.
const preview: Preview = {
  globalTypes: {
    mode: {
      description: "Light or dark",
      toolbar: { title: "Mode", icon: "mirror", items: ["light", "dark"], dynamicTitle: true },
    },
    profile: {
      description: "consumer: phones first, 48px controls. workspace: work tools, 40px controls.",
      toolbar: { title: "Profile", icon: "browser", items: ["consumer", "workspace"], dynamicTitle: true },
    },
  },
  initialGlobals: { mode: "light", profile: "consumer" },
  decorators: [
    (Story, context) => {
      const root = document.documentElement;
      root.dataset.theme = "paper";
      root.dataset.mode = String(context.globals.mode ?? "light");
      root.dataset.profile = String(context.globals.profile ?? "consumer");
      root.lang = "ko";
      return (
        <ToastProvider>
          <Story />
        </ToastProvider>
      );
    },
  ],
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    controls: { expanded: true },
  },
};

export default preview;
