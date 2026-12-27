import React, { act } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import SBWalletBalanceCard from "./SBWalletBalanceCard";

jest.mock("axios", () => ({ post: jest.fn() }));

test("loads only totals until an admin opens the filtered wallet report", async () => {
  const host = document.createElement("div");
  const root = createRoot(host);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  axios.post.mockImplementation(async (_, { branchId, page }) => ({
    data: {
      total: branchId ? 300000 : 500000, count: 1, pageSize: 25,
      wallets: page ? [{ _id: "1", customerName: "Ada Test", branchName: "Test branch",
        accountNumber: "T-SBW", availableBalance: 300000 }] : undefined,
    },
  }));
  try {
    await act(async () => root.render(<SBWalletBalanceCard branchOptions={[{ value: "b", label: "Test branch" }]} />));
    expect(host.textContent).toContain("500,000");
    expect(axios.post.mock.calls[0][1].page).toBeNull();
    await act(async () => host.querySelector(".select2-trigger").click());
    await act(async () => host.querySelectorAll("li")[1].click());
    expect(host.textContent).toContain("300,000");
    const dialog = host.querySelector("dialog");
    dialog.showModal = jest.fn();
    await act(async () => host.querySelector('[aria-label="View SB wallet balances"]').click());
    expect(dialog.showModal).toHaveBeenCalled();
    expect(axios.post.mock.calls[2][1]).toMatchObject({ branchId: "b", page: 1 });
    expect(dialog.textContent).toContain("Ada Test");
    expect(dialog.textContent).toContain("T-SBW");
    expect(dialog.textContent).toContain("₦300,000");
  } finally {
    act(() => root.unmount());
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
