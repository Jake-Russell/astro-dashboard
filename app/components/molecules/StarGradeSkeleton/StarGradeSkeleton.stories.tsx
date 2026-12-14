import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StarGradeSkeleton } from "./StarGradeSkeleton";

const meta = {
    component: StarGradeSkeleton,
} satisfies Meta<typeof StarGradeSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DarkMode: Story = {
    beforeEach: () => localStorage.setItem("theme", "dark"),
};
