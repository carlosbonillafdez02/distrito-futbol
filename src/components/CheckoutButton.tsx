"use client";

export default function CheckoutButton() {
  const handleCheckout = async () => {
    const response = await fetch("/api/checkout", {
      method: "POST",
    });

    const data = await response.json();

    window.location.href = data.url;
  };

  return (
    <button
      onClick={handleCheckout}
      className="rounded-xl bg-white px-6 py-4 font-semibold text-black"
    >
      Comprar ahora
    </button>
  );
}
