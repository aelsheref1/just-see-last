"use client";

import { useEffect, useState } from "react";
import { getReviews } from "@/src/services/reviews";

type Review = {
  id: number;
  customer_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

type Props = {
  productId: number;
};

export default function ReviewsList({
  productId,
}: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    loadReviews();
  }, [productId]);

  async function loadReviews() {
    const data = await getReviews(productId);
    setReviews(data as Review[]);
  }

  const average =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="mt-10 rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-2 text-2xl font-bold">
        Customer Reviews
      </h2>

      <p className="mb-6 text-gray-600">
        ⭐ {average} ({reviews.length} Reviews)
      </p>

      {reviews.length === 0 && (
        <p className="text-gray-500">
          No reviews yet.
        </p>
      )}

      <div className="space-y-5">

        {reviews.map((review) => (

          <div
            key={review.id}
            className="rounded-2xl border p-4"
          >

            <div className="flex items-center justify-between">

              <h3 className="font-bold">
                {review.customer_name}
              </h3>

              <span>
                {"⭐".repeat(review.rating)}
              </span>

            </div>

            <p className="mt-3 text-gray-700">
              {review.comment}
            </p>

            <p className="mt-3 text-sm text-gray-400">
              {new Date(
                review.created_at
              ).toLocaleDateString()}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}
