import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProductRequest } from "../redux/slices/productSlice";
import { getDeactivationSummary } from "../utils/confirmDeactivation";

export default function DeleteProductDialog({ product, onClose }) {
  const dialog = useRef(null);
  const dispatch = useDispatch();
  const deletion = useSelector(state => state.products.deletion);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    dialog.current.showModal();
    getDeactivationSummary(product, controller.signal).then(data => {
      if (!controller.signal.aborted) setSummary(data);
    }).catch(err => {
      if (controller.signal.aborted) return;
      setError(err.response?.data?.message || (err.response?.status === 404
        ? "The customer check is unavailable. Check that the backend is up to date."
        : "Could not check affected customers. Please try again."));
    });
    return () => controller.abort();
  }, [product]);

  const pending = submitted && deletion?.status === "pending";
  const failure = submitted ? deletion?.status === "error" && deletion.message : error;
  const success = submitted && deletion?.status === "success";
  const confirm = () => {
    setSubmitted(true);
    dispatch(deleteProductRequest({ productId: product._id }));
  };

  return (
    <dialog ref={dialog} aria-labelledby="delete-title"
      onCancel={event => { if (pending) event.preventDefault(); }}
      onClose={onClose}
      className="m-auto w-11/12 max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50">
      <h2 id="delete-title" className="break-words text-lg font-bold text-gray-900">
        {success || failure || pending ? product.name : summary?.title || "Checking affected customers…"}
      </h2>
      <div aria-live="polite">
        {failure && <p role="alert" className="mt-3 text-sm text-red-700">{failure}</p>}
        {success && <p className="mt-3 text-sm font-semibold text-green-700">{deletion.message}</p>}
        {pending && <p className="mt-3 text-sm text-gray-600">Updating product availability…</p>}
      </div>
      {summary && !submitted && (
        <>
          <dl className="my-4 divide-y rounded-lg bg-gray-50 px-3 text-sm">
            {summary.rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 py-2">
                <dt className="text-gray-600">{label}</dt>
                <dd className="font-semibold text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm leading-5 text-gray-600">{summary.notice}</p>
        </>
      )}
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" disabled={pending} onClick={() => dialog.current.close()}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50">
          {success || failure ? "Close" : "Cancel"}
        </button>
        {summary && !submitted && (
          <button type="button" onClick={confirm}
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800">
            Delete
          </button>
        )}
      </div>
    </dialog>
  );
}
