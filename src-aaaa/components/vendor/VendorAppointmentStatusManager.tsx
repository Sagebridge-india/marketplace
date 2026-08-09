"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  bookingId: string;
  currentStatus: string;
  currentPaymentStatus: string;
  currentVendorNote?: string | null;
};

type ApiResponse = {
  success?: boolean;
  message?: string;
};

const bookingStatuses = [
  "PENDING",
  "CONFIRMED",
  "REJECTED",
  "CANCELLED",
  "COMPLETED",
];

const paymentStatuses = [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
];

function formatStatus(value: string) {
  return value.replaceAll("_", " ");
}

export default function VendorAppointmentStatusManager({
  bookingId,
  currentStatus,
  currentPaymentStatus,
  currentVendorNote,
}: Props) {
  const router = useRouter();

  const [bookingStatus, setBookingStatus] = useState(currentStatus);
  const [paymentStatus, setPaymentStatus] = useState(currentPaymentStatus);
  const [vendorNote, setVendorNote] = useState(currentVendorNote || "");

  const [bookingLoading, setBookingLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    setBookingStatus(currentStatus);
    setPaymentStatus(currentPaymentStatus);
    setVendorNote(currentVendorNote || "");
  }, [currentStatus, currentPaymentStatus, currentVendorNote]);

  async function updateBookingStatus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setBookingLoading(true);
      setBookingMessage("");
      setBookingError("");

      const response = await fetch("/api/vendor/bookings/status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          bookingId,
          status: bookingStatus,
          vendorNote,
        }),
      });

      const data = (await response.json()) as ApiResponse;

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok) {
        setBookingError(
          data.message || "The booking status could not be updated."
        );
        return;
      }

      setBookingMessage(
        data.message || "The booking status was updated successfully."
      );

      router.refresh();
    } catch (error) {
      console.error("UPDATE_VENDOR_APPOINTMENT_STATUS_ERROR", error);
      setBookingError("An unexpected error occurred.");
    } finally {
      setBookingLoading(false);
    }
  }

  async function updatePaymentStatus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setPaymentLoading(true);
      setPaymentMessage("");
      setPaymentError("");

      const response = await fetch("/api/vendor/bookings/payment-status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          bookingId,
          paymentStatus,
        }),
      });

      const data = (await response.json()) as ApiResponse;

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok) {
        setPaymentError(
          data.message || "The payment status could not be updated."
        );
        return;
      }

      setPaymentMessage(
        data.message || "The payment status was updated successfully."
      );

      router.refresh();
    } catch (error) {
      console.error("UPDATE_VENDOR_APPOINTMENT_PAYMENT_ERROR", error);
      setPaymentError("An unexpected error occurred.");
    } finally {
      setPaymentLoading(false);
    }
  }

  const paymentUpdateDisabled =
    bookingStatus === "CANCELLED" || bookingStatus === "REJECTED";

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="mb-5">
        <h2 className="font-heading text-lg text-gray-900 dark:text-white">
          Manage Appointment
        </h2>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Update the booking and payment statuses. Every successful change is
          saved to the booking record and displayed in the customer account.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <form
          onSubmit={updateBookingStatus}
          className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <label
            htmlFor="bookingStatus"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Booking Status
          </label>

          <select
            id="bookingStatus"
            value={bookingStatus}
            onChange={(event) => setBookingStatus(event.target.value)}
            disabled={bookingLoading}
            className="h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-800 outline-none focus:border-brand-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-800 dark:bg-gray-950 dark:text-white"
          >
            {bookingStatuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>

          <label
            htmlFor="vendorNote"
            className="mb-2 mt-4 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Vendor Note
          </label>

          <textarea
            id="vendorNote"
            value={vendorNote}
            onChange={(event) => setVendorNote(event.target.value)}
            disabled={bookingLoading}
            rows={4}
            placeholder="Add an optional note for the customer."
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-brand-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-800 dark:bg-gray-950 dark:text-white"
          />

          {bookingMessage ? (
            <p className="mt-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
              {bookingMessage}
            </p>
          ) : null}

          {bookingError ? (
            <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {bookingError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={bookingLoading}
            className="mt-4 w-full rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {bookingLoading ? "Updating..." : "Update Booking Status"}
          </button>
        </form>

        <form
          onSubmit={updatePaymentStatus}
          className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <label
            htmlFor="paymentStatus"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Payment Status
          </label>

          <select
            id="paymentStatus"
            value={paymentStatus}
            onChange={(event) => setPaymentStatus(event.target.value)}
            disabled={paymentLoading || paymentUpdateDisabled}
            className="h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-800 outline-none focus:border-brand-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-800 dark:bg-gray-950 dark:text-white"
          >
            {paymentStatuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>

          <p className="mt-3 text-xs leading-5 text-gray-500 dark:text-gray-400">
            Payment status cannot be changed after a booking has been rejected
            or cancelled.
          </p>

          {paymentMessage ? (
            <p className="mt-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
              {paymentMessage}
            </p>
          ) : null}

          {paymentError ? (
            <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {paymentError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={paymentLoading || paymentUpdateDisabled}
            className="mt-4 w-full rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {paymentLoading ? "Updating..." : "Update Payment Status"}
          </button>
        </form>
      </div>
    </section>
  );
}