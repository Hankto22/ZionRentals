import React, { useState } from "react";

interface PaystackPaymentProps {
  amount: number;
  email: string;
  onSuccess?: (reference: string) => void;
}

const API_BASE = "http://localhost:5000/api/paystack"; // Adjust to your backend URL

export const PaystackPayment: React.FC<PaystackPaymentProps> = ({ amount, email, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePay = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_BASE}/initialize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, amount }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to initialize payment");
      }

      // Call onSuccess with reference if provided
      if (onSuccess) {
        onSuccess(data.reference);
      }

      // Redirect to Paystack payment page
      window.location.href = data.authorization_url;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">Pay with Paystack</p>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <button
        onClick={handlePay}
        disabled={loading || !email || !amount}
        className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900 disabled:opacity-30"
      >
        {loading ? "Processing..." : `Pay KSh ${amount.toLocaleString()}`}
      </button>
    </div>
  );
};