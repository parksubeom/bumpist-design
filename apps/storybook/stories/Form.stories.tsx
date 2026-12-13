import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Checkbox, Field, Input, Select, Textarea } from "@bumpist/ui";

const meta = { title: "Components/Form", component: Field } satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

const rooms = [
  { value: "a", label: "회의실 A (6명)" },
  { value: "b", label: "회의실 B (10명)" },
  { value: "c", label: "세미나실 (24명)" },
  { value: "d", label: "포커스 룸 (2명)", disabled: true },
  { value: "e", label: "라운지" },
];

export const RequestForm: Story = {
  args: { label: "제목", children: null },
  render: () => (
    <form className="flex max-w-md flex-col gap-stack" onSubmit={(e) => e.preventDefault()}>
      <Field label="제목" required>
        <Input name="title" placeholder="예: 다음 주 화요일 팀 회의" />
      </Field>
      <Field label="공간" description="인원에 맞는 곳을 골라 주세요">
        <Select options={rooms} placeholder="공간을 골라 주세요" name="room" />
      </Field>
      <Field label="메모">
        <Textarea name="memo" />
      </Field>
      <Checkbox label="확정되면 메일로 알려 주세요" description="회사 메일로 보내 드려요" defaultChecked />
      <Button type="submit">요청 보내기</Button>
    </form>
  ),
};

export const WithError: Story = {
  args: { label: "이메일", children: null },
  render: () => (
    <div className="max-w-md">
      <Field label="이메일" error="이메일 형식이 아니에요. @ 뒤까지 적어 주세요">
        <Input type="email" defaultValue="subeom@" />
      </Field>
    </div>
  ),
};

export const Disabled: Story = {
  args: { label: "이름", children: null },
  render: () => (
    <div className="flex max-w-md flex-col gap-stack">
      <Field label="이름" description="가입할 때 적은 이름이에요">
        <Input disabled defaultValue="박수범" />
      </Field>
      <Field label="공간">
        <Select options={rooms} disabled placeholder="고를 수 없어요" />
      </Field>
      <Checkbox label="관리자 권한" disabled />
    </div>
  ),
};
