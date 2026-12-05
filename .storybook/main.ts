import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
    stories: ["../app/**/*.mdx", "../app/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    addons: [
        "@chromatic-com/storybook",
        "@storybook/addon-vitest",
        "@storybook/addon-a11y",
        "@storybook/addon-docs",
        "storybook-addon-mock-date",
    ],
    framework: "@storybook/nextjs-vite",
    staticDirs: ["../public", "./static"],
    viteFinal: async (viteConfig) => {
        viteConfig.optimizeDeps = {
            ...viteConfig.optimizeDeps,
            include: [...(viteConfig.optimizeDeps?.include ?? []), "@sinonjs/fake-timers"],
        };
        return viteConfig;
    },
};

export default config;
