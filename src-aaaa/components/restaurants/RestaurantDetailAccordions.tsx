"use client";

import type { ReactNode } from "react";

import DetailAccordionCard from "@/components/detail/DetailAccordionCard";
import DetailVendorContent from "@/components/detail/DetailVendorContent";

export type RestaurantAccordionSection =
  | "DESCRIPTION"
  | "VIEW_VENDOR"
  | "SELECT_MENU"
  | "TABLE_RESERVATION";

type RestaurantDetailAccordionsProps = {
  openSection: RestaurantAccordionSection | null;
  onToggle: (section: RestaurantAccordionSection) => void;
  vendorName: string;
  vendorDescription?: string | null;
  vendorProfileHref?: string | null;
  descriptionContent: ReactNode;
  menuContent: ReactNode;
  reservationContent: ReactNode;
  reservationAction?: ReactNode;
};

export default function RestaurantDetailAccordions({
  openSection,
  onToggle,
  vendorName,
  vendorDescription,
  vendorProfileHref,
  descriptionContent,
  menuContent,
  reservationContent,
  reservationAction,
}: RestaurantDetailAccordionsProps) {
  return (
    <div className="mt-5 min-w-0 space-y-4">
      <DetailAccordionCard
        id="restaurant-description-accordion"
        number="01"
        title="Description"
        subtitle="Restaurant experience, cuisine, location, and essential details."
        isOpen={openSection === "DESCRIPTION"}
        onToggle={() => onToggle("DESCRIPTION")}
      >
        {descriptionContent}
      </DetailAccordionCard>

      <DetailAccordionCard
        id="restaurant-view-vendor-accordion"
        number="02"
        title="View Vendor"
        subtitle="Learn more about the marketplace vendor responsible for this restaurant."
        isOpen={openSection === "VIEW_VENDOR"}
        onToggle={() => onToggle("VIEW_VENDOR")}
      >
        <DetailVendorContent
          name={vendorName}
          description={vendorDescription}
          profileHref={vendorProfileHref}
        />
      </DetailAccordionCard>

      <DetailAccordionCard
        id="restaurant-select-menu-accordion"
        number="03"
        title="Select a Menu"
        subtitle="Choose regular or combo menu options for the reservation."
        isOpen={openSection === "SELECT_MENU"}
        onToggle={() => onToggle("SELECT_MENU")}
      >
        {menuContent}
      </DetailAccordionCard>

      <DetailAccordionCard
        id="restaurant-table-reservation-accordion"
        number="04"
        title="Table Reservation"
        subtitle="Select a date, time, guest count, and available table."
        isOpen={openSection === "TABLE_RESERVATION"}
        onToggle={() => onToggle("TABLE_RESERVATION")}
      >
        {reservationContent}
      </DetailAccordionCard>

      {reservationAction ? (
        <div className="min-w-0">{reservationAction}</div>
      ) : null}
    </div>
  );
}