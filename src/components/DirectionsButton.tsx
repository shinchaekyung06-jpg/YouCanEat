"use client";

import { useState } from "react";
import { DirectionsModal } from "@/components/DirectionsModal";

type DirectionsButtonProps = {
  restaurantName: string;
  destinationLat?: number;
  destinationLng?: number;
  size?: "small" | "large";
};

export function DirectionsButton({ restaurantName, destinationLat, destinationLng, size = "small" }: DirectionsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const buttonClasses =
    size === "large"
      ? "inline-flex items-center justify-center rounded-full bg-leaf-600 px-8 py-4 text-base font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100 w-full"
      : "inline-flex items-center justify-center rounded-full border border-leaf-100 bg-white px-4 py-2 text-sm font-bold text-leaf-700 shadow-sm transition hover:bg-leaf-50 focus:outline-none focus:ring-4 focus:ring-leaf-100";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={buttonClasses}
      >
        길찾기
      </button>
      {isOpen ? (
        <DirectionsModal
          isOpen
          onClose={() => setIsOpen(false)}
          restaurantName={restaurantName}
          destinationLat={destinationLat}
          destinationLng={destinationLng}
        />
      ) : null}
    </>
  );
}
