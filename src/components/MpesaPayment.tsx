import React, { useState } from "react";

export const MpesaPayment: React.FC<{ amount: number }> = ({ amount }) => {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendStkPush = async () => {
    if (!phone || !amount) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/mpesa/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phoneNumber: phone,
          amount: amount,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        setSent(true);
        setMessage(data.uiMessage);
      } else {
        setMessage(data.message || "Failed to send STK push");
      }
    } catch (error) {
      console.error("Error sending STK push:", error);
      setMessage("Failed to send STK push. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">Enter Mpesa number</p>

      <input
        className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
        placeholder="07..."
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {!sent ? (
        <button
          onClick={handleSendStkPush}
          disabled={loading || !phone}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send STK Push"}
        </button>
      ) : (
        <p className="text-xs text-cyan-300 text-center">
          STK Push sent! Complete payment on your phone.
        </p>
      )}

      {message && (
        <p className="text-xs text-center text-slate-300">{message}</p>
      )}

      <p className="text-xs text-slate-400 text-center">
        Amount: <span className="text-slate-100">KSh {amount.toLocaleString()}</span>
      </p>
    </div>
  );
};