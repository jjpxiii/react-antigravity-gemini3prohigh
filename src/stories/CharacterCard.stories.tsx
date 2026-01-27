import type { Meta, StoryObj } from "@storybook/react";
import CharacterCard from "../components/CharacterCard";
import { BrowserRouter } from "react-router-dom";

const meta = {
  title: "Components/CharacterCard",
  component: CharacterCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
} satisfies Meta<typeof CharacterCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    character: {
      id: 1,
      name: "Homer Simpson",
      portrait_path: "/character/1.webp", // Can trigger 404 in storybook if not proxied properly or absolute
      occupation: "Safety Inspector",
    },
    variant: "medium",
  },
};

export const Small: Story = {
  args: {
    character: {
      id: 3,
      name: "Bart Simpson",
      portrait_path: "cdn.thesimpsonsapi.com/500/character/3.webp",
      occupation: "Student",
    },
    variant: "small",
  },
};
