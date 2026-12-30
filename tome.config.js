/** @type {import('@tomehq/core').TomeConfig} */
export default {
  name: "ch4p",
  theme: {
    preset: "amber",
    accent: "#34d399",
    mode: "auto",
    fonts: {
      heading: "Michroma",
      body: "Inconsolata",
      code: "JetBrains Mono",
    },
  },
  analytics: {
    provider: "custom",
    key: "ch4p",
  },
  ai: { enabled: true },
  navigation: [
    {
      group: "Getting Started",
      pages: ["index", "getting-started", "first-channel"],
    },
    {
      group: "How-to Guides",
      pages: [
        "add-channel",
        "add-provider",
        "add-tool",
        "deploy-gateway",
        "configure-security",
        "use-memory",
        "use-canvas",
        "use-mcp",
        "use-mesh",
        "use-skills",
        "use-voice",
        "use-browser",
        "use-web-search",
        "use-x402",
        "use-cron-webhooks",
        "use-routing",
        "use-observability",
        "setup-imessage",
        "alternative-llm-setups",
        "test-channels",
      ],
    },
    {
      group: "Reference",
      pages: ["configuration", "cli", "interfaces", "security"],
    },
    {
      group: "Explanation",
      pages: ["architecture", "concurrency", "memory", "security-model"],
    },
  ],
};
