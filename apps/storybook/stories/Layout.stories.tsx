import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@bumpist/ui";

const meta = { title: "Components/Layout", component: Card } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const requests = [
  { id: 1, title: "회의실 A 화요일 오후", by: "김하늘", status: "대기" },
  { id: 2, title: "세미나실 금요일 오전", by: "이도윤", status: "승인됨" },
  { id: 3, title: "라운지 다음 주 월요일", by: "박서연", status: "반려됨" },
];
const tone = (s: string) => (s === "승인됨" ? "positive" : s === "반려됨" ? "negative" : "neutral") as const;

export const CardList: Story = {
  render: () => (
    <ul className="flex max-w-md flex-col gap-3">
      {requests.map((r) => (
        <li key={r.id}>
          <Card asChild>
            <a href={`#request-${r.id}`}>
              <div className="flex items-start justify-between gap-3">
                <CardTitle>{r.title}</CardTitle>
                <Badge tone={tone(r.status)}>{r.status}</Badge>
              </div>
              <CardDescription>{r.by} 님의 요청</CardDescription>
            </a>
          </Card>
        </li>
      ))}
    </ul>
  ),
};

export const RequestTable: Story = {
  globals: { profile: "workspace" },
  render: () => (
    <Table>
      <TableCaption>이번 주 공간 요청</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>요청</TableHead>
          <TableHead>요청한 사람</TableHead>
          <TableHead>상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((r) => (
          <TableRow key={r.id}>
            <TableCell>{r.title}</TableCell>
            <TableCell>{r.by}</TableCell>
            <TableCell>
              <Badge tone={tone(r.status)}>{r.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const StatusTabs: Story = {
  render: () => (
    <Tabs defaultValue="open" className="max-w-md">
      <TabsList aria-label="요청 상태">
        <TabsTrigger value="open">진행 중</TabsTrigger>
        <TabsTrigger value="done">완료</TabsTrigger>
      </TabsList>
      <TabsContent value="open">진행 중인 요청 2개</TabsContent>
      <TabsContent value="done">완료된 요청 1개</TabsContent>
    </Tabs>
  ),
};

export const ConfirmDelete: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="danger">요청 삭제</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>요청을 삭제할까요?</DialogTitle>
        <DialogDescription>삭제하면 되돌릴 수 없어요. 승인된 예약도 함께 취소돼요.</DialogDescription>
        <DialogFooter>
          <Button variant="secondary">취소</Button>
          <Button variant="danger">삭제하기</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
