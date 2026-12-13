import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, IconButton } from "@bumpist/ui";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "저장하기", variant: "primary", size: "md", loading: false, disabled: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["md", "sm"] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args} variant="primary">저장하기</Button>
      <Button {...args} variant="secondary">취소</Button>
      <Button {...args} variant="ghost">나중에</Button>
      <Button {...args} variant="danger">삭제</Button>
    </div>
  ),
};
export const Loading: Story = { args: { loading: true, children: "보내는 중" } };
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild variant="secondary">
      <a href="#new">새 요청 만들기</a>
    </Button>
  ),
};
export const Icon: Story = {
  render: () => (
    <IconButton
      label="더 보기"
      icon={
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <circle cx="4" cy="10" r="1.75" />
          <circle cx="10" cy="10" r="1.75" />
          <circle cx="16" cy="10" r="1.75" />
        </svg>
      }
    />
  ),
};
