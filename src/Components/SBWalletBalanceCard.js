import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaEye } from "react-icons/fa";
import { url } from "../redux/sagas/url";
import Select2 from "./Select2";
import DashboardDateRangeFields from "./DashboardDateRangeFields";

const money = amount => Number(amount).toLocaleString("en-US", { maximumFractionDigits: 2 });

export default function SBWalletBalanceCard({ branchOptions }) {
  const [branchId, setBranchId] = useState("");
  const [ranges, setRanges] = useState({});
  const { startDate = "", endDate = "" } = ranges.wallet || {};
  const [page, setPage] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const dialog = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setResult(null);
    setError("");
    if (endDate && startDate > endDate) {
      setError("Start date must be on or before end date.");
      return;
    }
    axios.post(`${url}/api/admindashboard/sbwalletbalance`, {
      branchId, date: { startDate, endDate }, page,
    }, {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` },
    }).then(({ data }) => {
      if (!controller.signal.aborted) setResult(data);
    }).catch(err => {
      if (!controller.signal.aborted) {
        setError(err.response?.data?.message || "Unable to load SB wallet balances.");
      }
    });
    return () => controller.abort();
  }, [branchId, startDate, endDate, page, retry]);

  const failure = error && (
    <div role="alert" className="text-xs text-red-800">
      {error} <button type="button" className="underline" onClick={() => setRetry(n => n + 1)}>Retry</button>
    </div>
  );

  return (
    <div className="relative rounded-lg bg-teal-200 p-1.5 shadow-md ring-1 ring-white/70 sm:p-3">
      <button type="button" title="View SB wallet balances" aria-label="View SB wallet balances"
        className="absolute right-2 top-2 text-teal-800 hover:text-teal-950"
        onClick={() => { setPage(1); dialog.current.showModal(); }}>
        <FaEye />
      </button>
      <h3 className="mb-1 pr-5 text-[10px] font-semibold leading-tight text-teal-900 sm:mb-2 sm:text-xs">
        SB Wallet Balance
      </h3>
      {failure || <p className="text-[11px] font-bold text-teal-900 sm:text-sm">
        {result ? money(result.total) : "Loading…"}
      </p>}
      <div className="mt-1 flex flex-col gap-1">
        <Select2 label="Branch" options={[{ value: "", label: "All branches" }, ...branchOptions]}
          value={branchId} onChange={setBranchId} />
        <DashboardDateRangeFields rangeKey="wallet" dateRanges={ranges} setDateRanges={setRanges} />
      </div>
      <dialog ref={dialog} onClose={() => setPage(null)} aria-labelledby="sb-wallet-title"
        className="m-auto max-h-[85vh] w-11/12 max-w-3xl rounded-xl bg-white p-4 text-gray-900 shadow-xl backdrop:bg-black/50 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id="sb-wallet-title" className="text-lg font-bold">SB Wallet Balance</h2>
          <button type="button" className="rounded border px-3 py-1" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          {branchOptions.find(b => b.value === branchId)?.label || "All branches"} · Current balances for wallets opened
          {startDate ? ` from ${startDate}` : ""} through {endDate || "today"}.
        </p>
        {page !== null && (failure || (result?.wallets ? (
          <>
            <p className="my-3 font-semibold text-teal-800">
              ₦{money(result.total)} across {result.count} {result.count === 1 ? "wallet" : "wallets"}
            </p>
            <div className="max-h-[50vh] overflow-auto">
              <table className="w-full whitespace-nowrap text-left text-sm">
                <thead className="sticky top-0 bg-teal-50">
                  <tr><th className="p-2">Customer</th><th className="p-2">Wallet number</th>
                    <th className="p-2">Branch</th><th className="p-2 text-right">Available balance</th></tr>
                </thead>
                <tbody>
                  {result.wallets.map(wallet => (
                    <tr key={wallet._id} className="border-b">
                      <td className="p-2">{wallet.customerName}</td><td className="p-2">{wallet.accountNumber}</td>
                      <td className="p-2">{wallet.branchName}</td>
                      <td className="p-2 text-right">₦{money(wallet.availableBalance)}</td>
                    </tr>
                  ))}
                  {!result.wallets.length && <tr><td colSpan={4} className="p-4 text-center">No matching wallets.</td></tr>}
                </tbody>
              </table>
            </div>
            {(result.count > result.pageSize || page > 1) && (
              <div className="mt-3 flex items-center justify-between text-sm">
                <button type="button" disabled={page === 1} className="disabled:opacity-40" onClick={() => setPage(page - 1)}>Previous</button>
                <span>Page {page} of {Math.ceil(result.count / result.pageSize)}</span>
                <button type="button" disabled={page * result.pageSize >= result.count} className="disabled:opacity-40" onClick={() => setPage(page + 1)}>Next</button>
              </div>
            )}
          </>
        ) : <p className="py-4">Loading wallets…</p>))}
      </dialog>
    </div>
  );
}
