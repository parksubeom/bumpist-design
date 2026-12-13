import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardTitle,
  Checkbox,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  ErrorState,
  Field,
  IconButton,
  Input,
  Select,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToastProvider,
  useToast,
} from "../src/index.js";

describe("cn", () => {
  it("lets a later Bumpist class win over an earlier one", () => {
    expect(cn("bg-surface", "bg-primary")).toBe("bg-primary");
    expect(cn("text-sm text-fg", "text-fg-muted")).toBe("text-sm text-fg-muted");
    expect(cn("rounded-control", "rounded-container")).toBe("rounded-container");
    expect(cn("gap-stack", "gap-4")).toBe("gap-4");
  });
});

describe("Button", () => {
  it("is a native button that doesn't submit forms by accident", () => {
    render(<Button>저장</Button>);
    const button = screen.getByRole("button", { name: "저장" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("bg-primary");
  });

  it("keeps its label while loading, and can't be pressed twice", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        보내는 중
      </Button>,
    );
    const button = screen.getByRole("button", { name: "보내는 중" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("styles a link with asChild", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/new">새 요청</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "새 요청" });
    expect(link.className).toContain("bg-surface");
  });

  it("uses a token pair the gate checks for danger", () => {
    render(<Button variant="danger">삭제</Button>);
    expect(screen.getByRole("button").className).toMatch(/bg-negative.*text-bg/);
  });
});

describe("IconButton", () => {
  it("is named by its label", async () => {
    const onClick = vi.fn();
    render(<IconButton label="닫기" icon={<svg />} onClick={onClick} />);
    await userEvent.click(screen.getByRole("button", { name: "닫기" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("Field with Input and Textarea", () => {
  it("links the label, help text and error to the input", () => {
    render(
      <Field label="이메일" description="로그인 링크를 보내 드려요" error="이메일 형식이 아니에요" required>
        <Input type="email" />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: /이메일/ });
    expect(input).toBeInvalid();
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription("로그인 링크를 보내 드려요 이메일 형식이 아니에요");
  });

  it("is valid without an error", () => {
    render(
      <Field label="메모">
        <Textarea />
      </Field>,
    );
    const textarea = screen.getByRole("textbox", { name: "메모" });
    expect(textarea).not.toBeInvalid();
    expect(textarea.tagName).toBe("TEXTAREA");
  });

  it("lets explicit props win over the Field's", () => {
    render(
      <Field label="이름">
        <Input id="custom" />
      </Field>,
    );
    expect(screen.getByRole("textbox").id).toBe("custom");
  });
});

describe("Select", () => {
  const options = [
    { value: "kr", label: "한국" },
    { value: "jp", label: "일본" },
    { value: "us", label: "미국" },
  ];

  it("is labelled by its Field and chooses an option with the keyboard", async () => {
    const user = userEvent.setup();
    function Example() {
      const [value, setValue] = useState<string>();
      return (
        <>
          <Field label="나라">
            <Select options={options} placeholder="골라 주세요" {...(value ? { value } : {})} onValueChange={setValue} />
          </Field>
          <output>{value ?? "none"}</output>
        </>
      );
    }
    render(<Example />);
    const trigger = screen.getByRole("combobox", { name: "나라" });
    expect(trigger).toHaveTextContent("골라 주세요");
    trigger.focus();
    await user.keyboard("{Enter}");
    const listbox = await screen.findByRole("listbox");
    await user.click(within(listbox).getByRole("option", { name: "일본" }));
    expect(screen.getByText("jp")).toBeInTheDocument();
    expect(trigger).toHaveTextContent("일본");
  });
});

describe("Checkbox", () => {
  it("toggles from its label", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="알림 받기" description="새 요청이 오면 알려 드려요" />);
    const box = screen.getByRole("checkbox", { name: "알림 받기" });
    expect(box).not.toBeChecked();
    expect(box).toHaveAccessibleDescription("새 요청이 오면 알려 드려요");
    await user.click(screen.getByText("알림 받기"));
    expect(box).toBeChecked();
    await user.keyboard(" ");
    expect(box).not.toBeChecked();
  });

  it("stays put when disabled", async () => {
    render(<Checkbox label="동의" disabled />);
    const box = screen.getByRole("checkbox", { name: "동의" });
    await userEvent.click(box);
    expect(box).not.toBeChecked();
  });
});

describe("Card", () => {
  it("can be a link to the item", () => {
    render(
      <Card asChild>
        <a href="/requests/1">
          <CardTitle>회의실 예약</CardTitle>
        </a>
      </Card>,
    );
    const link = screen.getByRole("link", { name: "회의실 예약" });
    expect(link.className).toContain("rounded-container");
  });
});

describe("EmptyState and ErrorState", () => {
  it("says why it's empty and offers the first action", () => {
    render(<EmptyState title="아직 요청이 없어요" description="첫 요청을 만들어 보세요" action={<Button>새 요청</Button>} />);
    expect(screen.getByText("아직 요청이 없어요")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "새 요청" })).toBeInTheDocument();
  });

  it("announces an error and retries", async () => {
    const retry = vi.fn();
    render(<ErrorState title="불러오지 못했어요" retry={retry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("불러오지 못했어요");
    await userEvent.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("doesn't use an alert for forbidden", () => {
    render(<ErrorState kind="forbidden" title="볼 수 없는 화면이에요" />);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("볼 수 없는 화면이에요")).toBeInTheDocument();
  });
});

describe("Dialog", () => {
  it("opens, traps focus, closes with Esc and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="danger">삭제</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>요청을 삭제할까요?</DialogTitle>
          <DialogDescription>삭제하면 되돌릴 수 없어요.</DialogDescription>
          <DialogFooter>
            <Button variant="danger">삭제하기</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "삭제" });
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "요청을 삭제할까요?" });
    expect(dialog).toHaveAccessibleDescription("삭제하면 되돌릴 수 없어요.");
    expect(within(dialog).getByRole("button", { name: "닫기" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });
});

describe("Tabs", () => {
  it("moves between tabs with arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="open">
        <TabsList aria-label="요청 상태">
          <TabsTrigger value="open">진행 중</TabsTrigger>
          <TabsTrigger value="done">완료</TabsTrigger>
        </TabsList>
        <TabsContent value="open">진행 중인 요청</TabsContent>
        <TabsContent value="done">완료된 요청</TabsContent>
      </Tabs>,
    );
    screen.getByRole("tab", { name: "진행 중" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "완료" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("완료된 요청");
  });
});

describe("Badge and Skeleton", () => {
  it("says the status in words", () => {
    render(<Badge tone="positive">승인됨</Badge>);
    expect(screen.getByText("승인됨").className).toMatch(/bg-positive.*text-bg/);
  });

  it("hides skeletons from screen readers", () => {
    const { container } = render(<Skeleton className="w-32" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Table", () => {
  it("is a real table with column headers", () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>이름</TableHead>
            <TableHead>상태</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>회의실 예약</TableCell>
            <TableCell>대기</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole("columnheader", { name: "이름" })).toHaveAttribute("scope", "col");
    expect(screen.getByRole("cell", { name: "회의실 예약" })).toBeInTheDocument();
  });
});

describe("Toast", () => {
  function Saver({ tone }: { tone?: "positive" | "negative" }) {
    const { toast } = useToast();
    return <Button onClick={() => toast({ title: tone === "negative" ? "저장하지 못했어요" : "저장했어요", ...(tone ? { tone } : {}) })}>저장</Button>;
  }

  it("shows feedback after an action and closes from its button", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Saver tone="positive" />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "저장" }));
    expect(await screen.findByText("저장했어요")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "닫기" }));
    expect(screen.queryByText("저장했어요")).toBeNull();
  });

  it("needs the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => render(<Saver />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});
