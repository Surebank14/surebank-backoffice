import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import axios from "axios";
import productSaga from "../redux/sagas/productSaga";
import products, { fetchProductsSuccess } from "../redux/slices/productSlice";
import DeleteProductDialog from "./DeleteProductDialog";

jest.mock("axios", () => ({ get: jest.fn(), delete: jest.fn() }));

const product = { _id: "fan", name: "Desk fan", stock: 12, isActive: true };
let root, host, store, task;
const close = jest.fn();

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const saga = createSagaMiddleware();
  store = configureStore({ reducer: { products }, middleware: defaults => defaults().concat(saga) });
  task = saga.run(productSaga);
  store.dispatch(fetchProductsSuccess([product]));
  host = document.createElement("div");
  root = createRoot(host);
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.dispatchEvent(new Event("close")); };
  axios.get.mockResolvedValue({ data: { customers: 3, paidCustomers: 2, requests: 1, paidAmount: 500 } });
});

afterEach(() => {
  act(() => root.unmount());
  task.cancel();
  jest.clearAllMocks();
  delete HTMLDialogElement.prototype.showModal;
  delete HTMLDialogElement.prototype.close;
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

const open = async () => {
  await act(async () => {
    root.render(<Provider store={store}><DeleteProductDialog product={product} onClose={close} /></Provider>);
  });
  return host.querySelector("dialog[open]");
};
const click = async label => act(async () => {
  [...host.querySelectorAll("button")].find(b => b.textContent === label).click();
});

test("shows the impact and allows cancellation without a delete request", async () => {
  const dialog = await open();
  expect(dialog.textContent).toContain("Desk fan");
  expect(dialog.textContent).toContain("₦500");
  await click("Cancel");
  expect(close).toHaveBeenCalled();
  expect(axios.delete).not.toHaveBeenCalled();
});

test("shows the server response after confirmation and keeps the inactive row", async () => {
  axios.delete.mockResolvedValue({ data: { message: "Fan deactivated" } });
  const dialog = await open();
  await click("Delete");
  expect(axios.delete).toHaveBeenCalledTimes(1);
  expect(dialog.textContent).toContain("Fan deactivated");
  expect(store.getState().products.products[0].isActive).toBe(false);
  await click("Close");
  expect(close).toHaveBeenCalled();
});

test("preview failure displays an alert without enabling deletion", async () => {
  axios.get.mockRejectedValueOnce({ response: { status: 404 } });
  const dialog = await open();
  expect(dialog.querySelector('[role="alert"]').textContent).toContain("customer check is unavailable");
  expect(dialog.querySelectorAll("button")).toHaveLength(1);
  expect(axios.delete).not.toHaveBeenCalled();
});

test("delete failure displays the server error and leaves the product active", async () => {
  axios.delete.mockRejectedValueOnce({ response: { data: { message: "Access denied" } } });
  const dialog = await open();
  await click("Delete");
  expect(dialog.querySelector('[role="alert"]').textContent).toBe("Access denied");
  expect(store.getState().products.products[0].isActive).toBe(true);
});
