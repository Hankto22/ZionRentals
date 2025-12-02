import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const API_BASE = "http://localhost:3000/paystack";

export const PaymentCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Verifying payment...");
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const reference = searchParams.get("reference");
    if (!reference) {
      setStatus("No reference provided");
      return;
    }

    const verifyPayment = async () => {
      try {
        const res = await fetch(`${API_BASE}/verify/${reference}`);
        const result = await res.json();

        if (res.ok && result.success && result.paystack?.status === "success") {
          setStatus("Payment successful! 🎉");
        } else {
          setStatus("Payment verification failed or not successful.");
        }
        setData(result);
      } catch (err) {
        setStatus("Error verifying payment.");
      }
    };

    verifyPayment();
  }, [searchParams]);

  return (
    <div className="py-10 text-center">
      <h2 className="text-2xl font-light tracking-[0.25em] text-slate-50 mb-4">Payment Status</h2>
      <p className="text-slate-300">{status}</p>
      {data && (
        <pre className="mt-4 text-xs text-slate-400 bg-slate-900 p-4 rounded max-w-2xl mx-auto overflow-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
};