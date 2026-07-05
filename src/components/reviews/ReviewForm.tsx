"use client";

import { useState } from "react";
import { addReview } from "@/src/services/reviews";

type Props = {
  productId: number;
  onAdded?: () => void;
};

export default function ReviewForm({
  productId,
  onAdded,
}: Props) {
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitReview() {
    if (!customerName.trim()) {
      alert("Please enter your name.");
      return;
    }

    setLoading(true);

    try {
      await addReview({
        product_id: productId,
        customer_name: customerName,
        rating,
        comment,
      });

      setCustomerName("");
      setRating(5);
      setComment("");

      alert("Review submitted successfully.");

      onAdded?.();
    } catch (err) {
      console.error(err);
      alert("Failed to submit review.");
    }

    setLoading(false);
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Write a Review
      </h2>

      <input
        type="text"
        placeholder="Your Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="mb-4 w-full rounded-xl border p-3"
      />

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="mb-4 w-full rounded-xl border p-3"
      >
        <option value={5}>★★★★★ (5)</option>
        <option value={4}>★★★★☆ (4)</option>
        <option value={3}>★★★☆☆ (3)</option>
        <option value={2}>★★☆☆☆ (2)</option>
        <option value={1}>★☆☆☆☆ (1)</option>
      </select>

      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="mb-6 h-32 w-full rounded-xl border p-3"
      />

      <button
        onClick={submitReview}
        disabled={loading}
        className="w-full rounded-xl bg-[#264653] py-3 font-semibold text-white hover:bg-[#1f3a3f] disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>

    </div>
  );
}
