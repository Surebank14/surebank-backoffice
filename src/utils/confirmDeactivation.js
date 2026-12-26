import axios from "axios";
import { url } from "../redux/sagas/url";

export const getDeactivationSummary = async (product, signal) => {
  const { data } = await axios.get(`${url}/api/products/${product._id}/deactivation-impact`, {
    signal,
    headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` },
  });
  if (data?.customers == null) throw new Error("Missing product impact summary");
  return {
    title: `Mark ${product.name} as Out of Market?`,
    rows: [
      ["Customers awaiting delivery", data.customers],
      ["Customers with payments", data.paidCustomers],
      ["Pending paid requests", data.requests],
      ...(data.paidAmount == null ? [] : [["Amount paid", `₦${data.paidAmount.toLocaleString()}`]]),
      ["Stock across branches", product.totalStock ?? product.stock ?? 0],
    ],
    notice: "New selections, requests and deliveries will stop. Existing payments and stock will remain unchanged. You can reactivate this product later.",
  };
};

export const confirmDeactivation = async product => {
  const { title, rows, notice } = await getDeactivationSummary(product);
  return window.confirm([title, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", notice].join("\n"));
};
