import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import EcommerceOrderDetail from "./EcommerceOrderDetail";

jest.mock("react-router-dom", () => ({
  useParams: () => ({ id: "order" }),
  useNavigate: () => jest.fn(),
}));

function renderDetails(walletBalance, items) {
  const order = {
    paymentType: "installment", accountMode: "multi_item", accountNumber: "SB1",
    items: items.map((item, index) => ({ ...item, _id: String(index) })),
    installmentPlan: { totalPaid: 150000, remainingBalance: 400000 },
    customerStatement: { paidTotal: 150000, walletBalance },
  };
  const store = configureStore({ reducer: () => ({ ecommerceOrders: { order } }) });
  const host = document.createElement("div");
  const root = createRoot(host);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    act(() => root.render(<Provider store={store}><EcommerceOrderDetail /></Provider>));
    return host.cloneNode(true);
  } finally {
    act(() => root.unmount());
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
}

test.each([
  [250000, "₦150,000"],
  [400000, "₦0"],
  [500000, "₦0"],
  [0, "₦400,000"],
])("shows wallet funds separately from product payments with a wallet of %s", (wallet, expected) => {
  const host = renderDetails(wallet, [
    { subtotal: 200000, paidAmount: 150000 },
    { subtotal: 350000, paidAmount: 0 },
    { subtotal: 50000, fulfillmentStatus: "delivered" },
    { subtotal: 90000, fulfillmentStatus: "completed" },
  ]);
  const labels = Array.from(host.querySelectorAll("span"));
  const wallets = labels.filter(label => label.textContent.startsWith("Wallet Balance"));
  expect(wallets).toHaveLength(2);
  wallets.forEach(label => expect(label.nextElementSibling.textContent.trim()).toBe(`₦${wallet.toLocaleString()}`));
  const remaining = labels.find(label => label.textContent === "Remaining Balance:");
  expect(remaining.nextElementSibling.textContent).toBe(expected);
  if (wallet >= 400000) expect(host.textContent).toContain("Unpaid items still require payment");
});
