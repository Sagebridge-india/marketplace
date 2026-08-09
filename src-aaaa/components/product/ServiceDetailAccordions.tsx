"use client";

import { useState } from "react";

import DetailAccordionCard from "@/components/detail/DetailAccordionCard";
import DetailVendorContent from "@/components/detail/DetailVendorContent";
import ServiceBookingForm from "@/components/product/ServiceBookingForm";

type AvailableAppointmentSlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number | null;
  capacity: number;
  bookedCount: number;
  note: string | null;
};

type ServiceAccordionSection =
  | "DESCRIPTION"
  | "VIEW_VENDOR"
  | "APPOINTMENT_BOOKING";

type ServiceDetailAccordionsProps = {
  serviceId: string;
  serviceTitle: string;
  description?: string | null;
  vendorName: string;
  vendorSlug?: string | null;
  vendorDescription?: string | null;
  price: number;
  currency: string;
  slots: AvailableAppointmentSlot[];
};

export default function ServiceDetailAccordions({
  serviceId,
  serviceTitle,
  description,
  vendorName,
  vendorSlug,
  vendorDescription,
  price,
  currency,
  slots,
}: ServiceDetailAccordionsProps) {
  const [openAccordionSection, setOpenAccordionSection] =
    useState<ServiceAccordionSection | null>(null);

  function toggleAccordionSection(section: ServiceAccordionSection) {
    setOpenAccordionSection((currentSection) =>
      currentSection === section ? null : section
    );
  }

  return (
    <div className="mt-8 min-w-0 space-y-4">
      <DetailAccordionCard
        id="service-description-accordion"
        number="01"
        title="Description"
        subtitle="Review the service overview and essential information."
        isOpen={openAccordionSection === "DESCRIPTION"}
        onToggle={() => toggleAccordionSection("DESCRIPTION")}
      >
        <p className="text-[15px] leading-7 text-[#666666]">
          {description?.trim() ||
            "Detailed service information will be available soon."}
        </p>
      </DetailAccordionCard>

      <DetailAccordionCard
        id="service-view-vendor-accordion"
        number="02"
        title="View Vendor"
        subtitle="Learn more about the marketplace vendor responsible for this service."
        isOpen={openAccordionSection === "VIEW_VENDOR"}
        onToggle={() => toggleAccordionSection("VIEW_VENDOR")}
      >
        <DetailVendorContent
          name={vendorName}
          description={vendorDescription}
          profileHref={vendorSlug ? `/vendors/${vendorSlug}` : null}
        />
      </DetailAccordionCard>

      <DetailAccordionCard
        id="service-appointment-booking-accordion"
        number="03"
        title="Appointment Booking"
        subtitle="Select an available date and time to book this service."
        isOpen={openAccordionSection === "APPOINTMENT_BOOKING"}
        onToggle={() => toggleAccordionSection("APPOINTMENT_BOOKING")}
      >
        <ServiceBookingForm
          serviceId={serviceId}
          serviceTitle={serviceTitle}
          price={price}
          currency={currency}
          slots={slots}
          embedded
          actionPortalTargetId="service-book-appointment-action"
        />
      </DetailAccordionCard>

      <div
        id="service-book-appointment-action"
        className={slots.length > 0 ? "w-full" : "hidden"}
      />
    </div>
  );
}