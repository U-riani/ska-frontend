import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-3xl font-bold text-red-600 mb-4">
        ❌ Payment Cancelled
      </h1>
      <p className="text-gray-700 mb-4">
        It seems you cancelled the payment or it wasn’t completed.
      </p>
      <button
        onClick={() => navigate("/events")}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
      >
        Back to Events
      </button>
    </div>
  );
};

export default PaymentCancel;
