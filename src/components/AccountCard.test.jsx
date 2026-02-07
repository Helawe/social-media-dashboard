import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AccountCard from "./AccountCard";

describe("AccountCard", () => {
  const account = {
    id: "1",
    platformName: "Twitter",
    followersCount: 15420,
    engagementRate: 3.8,
    postsCount: 342,
  };

  it("renders account information", () => {
    render(
      <AccountCard account={account} onEdit={() => {}} onDelete={() => {}} />,
    );

    expect(screen.getByText("Twitter")).toBeInTheDocument();
    expect(screen.getByText(/15,420/)).toBeInTheDocument();
    expect(screen.getByText(/3.8%/)).toBeInTheDocument();
  });

  it("calls edit handler when edit button is clicked", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    render(
      <AccountCard account={account} onEdit={onEdit} onDelete={() => {}} />,
    );

    await user.click(screen.getByLabelText(/edit account/i));
    expect(onEdit).toHaveBeenCalledOnce();
  });
});
