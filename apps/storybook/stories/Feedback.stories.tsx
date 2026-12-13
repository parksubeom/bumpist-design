import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, EmptyState, ErrorState, Skeleton, useToast } from "@bumpist/ui";

const meta = { title: "Components/Feedback", component: EmptyState } satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    title: "아직 요청이 없어요",
    description: "첫 요청을 만들면 여기에서 진행 상황을 볼 수 있어요.",
    action: <Button>새 요청 만들기</Button>,
  },
};

export const LoadError: Story = {
  args: { title: "" },
  render: () => (
    <ErrorState
      title="요청 목록을 불러오지 못했어요"
      description="인터넷 연결을 확인한 뒤 다시 시도해 주세요."
      retry={() => undefined}
    />
  ),
};

export const Forbidden: Story = {
  args: { title: "" },
  render: () => (
    <ErrorState
      kind="forbidden"
      title="이 화면은 관리자만 볼 수 있어요"
      description="권한이 필요하면 팀 관리자에게 요청해 주세요."
      action={<Button variant="secondary">홈으로</Button>}
    />
  ),
};

export const Loading: Story = {
  args: { title: "" },
  render: () => (
    <div aria-busy="true" className="flex max-w-md flex-col gap-3">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="w-full" />
      <Skeleton className="w-3/4" />
    </div>
  ),
};

export const Badges: Story = {
  args: { title: "" },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>대기</Badge>
      <Badge tone="primary">새 요청 3</Badge>
      <Badge tone="positive">승인됨</Badge>
      <Badge tone="notice">확인 필요</Badge>
      <Badge tone="negative">반려됨</Badge>
    </div>
  ),
};

function ToastButtons() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => toast({ title: "저장했어요", tone: "positive" })}>
        저장 알림
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({ title: "저장하지 못했어요", description: "잠시 뒤 다시 시도해 주세요.", tone: "negative" })
        }
      >
        오류 알림
      </Button>
    </div>
  );
}

export const Toasts: Story = { args: { title: "" }, render: () => <ToastButtons /> };
