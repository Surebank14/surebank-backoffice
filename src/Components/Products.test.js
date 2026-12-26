import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Products from "./Products";
import { updateProductRequest } from "../redux/slices/productSlice";

jest.mock("./ProductStockHistory", () => () => null);
jest.mock("react-router-dom", () => ({ Link: "a" }));
jest.mock("../utils/confirmDeactivation", () => ({ confirmDeactivation: jest.fn() }));

test("reactivation requires confirmation and targets the selected product", () => {
  const state = {
    products: { products: [{ _id: "fan", name: "Desk fan", price: 100, isActive: false }] },
    productCategories: { categories: [] }, branch: { branches: [] },
  };
  const store = configureStore({ reducer: () => state });
  const dispatch = jest.spyOn(store, "dispatch").mockImplementation(action => action);
  const host = document.createElement("div");
  const root = createRoot(host);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  localStorage.setItem("staffRole", "ProductManager");
  try {
    act(() => root.render(<Provider store={store}><Products /></Provider>));
    const dialog = host.querySelector("dialog");
    // jsdom doesn't implement the native dialog methods.
    dialog.showModal = () => dialog.setAttribute("open", "");
    dialog.close = () => {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    };
    const click = (scope, label) => act(() => {
      [...scope.querySelectorAll("button")].find(b => b.textContent === label).click();
    });
    dispatch.mockClear();
    click(host.querySelector("tbody"), "Reactivate");
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(dialog.textContent).toContain("Desk fan");
    click(dialog, "Cancel");
    expect(dialog.hasAttribute("open")).toBe(false);
    expect(dispatch).not.toHaveBeenCalled();
    click(host.querySelector("tbody"), "Reactivate");
    click(dialog, "Reactivate");
    expect(dispatch).toHaveBeenCalledTimes(1);
    const [action] = dispatch.mock.calls[0];
    expect(updateProductRequest.match(action)).toBe(true);
    expect(action.payload.productId).toBe("fan");
    expect(action.payload.formData.get("isActive")).toBe("true");
  } finally {
    act(() => root.unmount());
    localStorage.removeItem("staffRole");
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
