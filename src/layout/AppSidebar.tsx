"use client";

import React, {
  useCallback,
  useEffect,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useSidebar } from "../context/SidebarContext";
import {
  ChevronDownIcon,
  HorizontaLDots,
} from "../icons/index";

type NavLeafItem = {
  name: string;
  path: string;
  pro?: boolean;
};

type NavSubItem = {
  name: string;
  path?: string;
  pro?: boolean;
  subItems?: NavLeafItem[];
};

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: NavSubItem[];
};

type MenuSection = "main" | "tools";

type OpenTopMenu = {
  section: MenuSection;
  index: number;
};

type OpenNestedMenu = {
  section: MenuSection;
  parentIndex: number;
  index: number;
};

function DashboardIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4 4.75C4 3.78 4.78 3 5.75 3h4.5C11.22 3 12 3.78 12 4.75v4.5c0 .97-.78 1.75-1.75 1.75h-4.5C4.78 11 4 10.22 4 9.25v-4.5ZM14 4.75C14 3.78 14.78 3 15.75 3h2.5C19.22 3 20 3.78 20 4.75v7.5c0 .97-.78 1.75-1.75 1.75h-2.5C14.78 14 14 13.22 14 12.25v-7.5ZM4 14.75C4 13.78 4.78 13 5.75 13h4.5c.97 0 1.75.78 1.75 1.75v4.5c0 .97-.78 1.75-1.75 1.75h-4.5C4.78 21 4 20.22 4 19.25v-4.5ZM14 16.75c0-.97.78-1.75 1.75-1.75h2.5c.97 0 1.75.78 1.75 1.75v2.5c0 .97-.78 1.75-1.75 1.75h-2.5c-.97 0-1.75-.78-1.75-1.75v-2.5Z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 19.25C3 15.8 5.8 13 9.25 13h.5C13.2 13 16 15.8 16 19.25c0 .97-.78 1.75-1.75 1.75h-9.5C3.78 21 3 20.22 3 19.25ZM17.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17.25 13c-.5 0-.98.05-1.45.16A7.7 7.7 0 0 1 18 18.5v.75c0 .63-.16 1.22-.44 1.75h2.69c.97 0 1.75-.78 1.75-1.75A6.25 6.25 0 0 0 15.75 13h1.5Z" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 2.5 3.5 6.75v10.5L12 21.5l8.5-4.25V6.75L12 2.5Zm0 2.24 5.26 2.63L12 10 6.74 7.37 12 4.74ZM5.5 9.12l5.5 2.75v6.9L5.5 16.02v-6.9Zm7.5 9.65v-6.9l5.5-2.75v6.9L13 18.77Z" />
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M5.25 3h13.5c.72 0 1.36.46 1.59 1.14L22 9v1.25A3.75 3.75 0 0 1 18.25 14c-.97 0-1.86-.37-2.52-.97A3.73 3.73 0 0 1 13.25 14c-.97 0-1.86-.37-2.52-.97A3.73 3.73 0 0 1 8.25 14c-.97 0-1.86-.37-2.52-.97A3.73 3.73 0 0 1 3.25 14 3.75 3.75 0 0 1-.5 10.25V9l1.66-4.86C1.39 3.46 2.03 3 2.75 3h2.5Zm-1 12.5c.41 0 .75.34.75.75V19h14v-2.75a.75.75 0 0 1 1.5 0V20c0 .55-.45 1-1 1h-16c-.55 0-1-.45-1-1v-3.75c0-.41.34-.75.75-.75Z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M7 2.75a.75.75 0 0 1 1.5 0V4h7V2.75a.75.75 0 0 1 1.5 0V4h1.25A2.75 2.75 0 0 1 21 6.75v11.5A2.75 2.75 0 0 1 18.25 21H5.75A2.75 2.75 0 0 1 3 18.25V6.75A2.75 2.75 0 0 1 5.75 4H7V2.75ZM4.5 9v9.25c0 .69.56 1.25 1.25 1.25h12.5c.69 0 1.25-.56 1.25-1.25V9h-15ZM6 12.75c0-.41.34-.75.75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5A.75.75 0 0 1 6 12.75ZM6.75 15.5a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3.25 3a.75.75 0 0 0 0 1.5h1.09l2.25 10.13A2.75 2.75 0 0 0 9.27 16.8h7.98a2.75 2.75 0 0 0 2.65-2.03l1.43-5.24A2 2 0 0 0 19.4 7H7.12L6.48 4.13A1.75 1.75 0 0 0 4.77 3H3.25ZM9 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    </svg>
  );
}

function PaymentIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4.75 5A2.75 2.75 0 0 0 2 7.75v8.5A2.75 2.75 0 0 0 4.75 19h14.5A2.75 2.75 0 0 0 22 16.25v-8.5A2.75 2.75 0 0 0 19.25 5H4.75ZM3.5 8.75v-1c0-.69.56-1.25 1.25-1.25h14.5c.69 0 1.25.56 1.25 1.25v1h-17Zm0 2h17v5.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-5.5ZM6 14.75c0-.41.34-.75.75-.75h3.5a.75.75 0 0 1 0 1.5h-3.5A.75.75 0 0 1 6 14.75Z" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4 5.75C4 4.78 4.78 4 5.75 4h2.5C9.22 4 10 4.78 10 5.75v2.5C10 9.22 9.22 10 8.25 10h-2.5C4.78 10 4 9.22 4 8.25v-2.5ZM14 5.75C14 4.78 14.78 4 15.75 4h2.5C19.22 4 20 4.78 20 5.75v2.5c0 .97-.78 1.75-1.75 1.75h-2.5C14.78 10 14 9.22 14 8.25v-2.5ZM4 15.75C4 14.78 4.78 14 5.75 14h2.5c.97 0 1.75.78 1.75 1.75v2.5c0 .97-.78 1.75-1.75 1.75h-2.5C4.78 20 4 19.22 4 18.25v-2.5ZM14 15.75c0-.97.78-1.75 1.75-1.75h2.5c.97 0 1.75.78 1.75 1.75v2.5c0 .97-.78 1.75-1.75 1.75h-2.5c-.97 0-1.75-.78-1.75-1.75v-2.5Z" />
    </svg>
  );
}

function CouponIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4.75 5A2.75 2.75 0 0 0 2 7.75v2.1c0 .38.28.7.65.75A1.5 1.5 0 0 1 4 12a1.5 1.5 0 0 1-1.35 1.4.75.75 0 0 0-.65.75v2.1A2.75 2.75 0 0 0 4.75 19h14.5A2.75 2.75 0 0 0 22 16.25v-2.1a.75.75 0 0 0-.65-.75A1.5 1.5 0 0 1 20 12a1.5 1.5 0 0 1 1.35-1.4.75.75 0 0 0 .65-.75v-2.1A2.75 2.75 0 0 0 19.25 5H4.75Zm9.72 4.47a.75.75 0 1 1 1.06 1.06l-5 5a.75.75 0 0 1-1.06-1.06l5-5ZM9.5 10.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0ZM14.5 14.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z" />
    </svg>
  );
}

function ReviewIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 3.5a.9.9 0 0 1 .8.5l1.95 3.95 4.36.63a.9.9 0 0 1 .5 1.54l-3.15 3.07.74 4.34a.9.9 0 0 1-1.31.95L12 16.44l-3.9 2.05a.9.9 0 0 1-1.3-.95l.74-4.34-3.15-3.07a.9.9 0 0 1 .5-1.54l4.36-.63L11.2 4a.9.9 0 0 1 .8-.5Z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 2.75A5.75 5.75 0 0 0 6.25 8.5v2.7c0 .8-.27 1.57-.76 2.2l-.93 1.18A2.25 2.25 0 0 0 6.33 18.2h11.34a2.25 2.25 0 0 0 1.77-3.62l-.93-1.18a3.55 3.55 0 0 1-.76-2.2V8.5A5.75 5.75 0 0 0 12 2.75ZM9.5 19.25a2.5 2.5 0 0 0 5 0h-5Z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4.75 20A1.75 1.75 0 0 1 3 18.25V5a.75.75 0 0 1 1.5 0v13.25c0 .14.11.25.25.25H20a.75.75 0 0 1 0 1.5H4.75ZM8 16.25v-5.5C8 9.78 8.78 9 9.75 9s1.75.78 1.75 1.75v5.5A1.75 1.75 0 0 1 9.75 18 1.75 1.75 0 0 1 8 16.25ZM13 16.25v-9.5C13 5.78 13.78 5 14.75 5s1.75.78 1.75 1.75v9.5A1.75 1.75 0 0 1 14.75 18 1.75 1.75 0 0 1 13 16.25ZM18 16.25v-3.5c0-.97.78-1.75 1.75-1.75s1.75.78 1.75 1.75v3.5A1.75 1.75 0 0 1 19.75 18 1.75 1.75 0 0 1 18 16.25Z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm0 1.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z" />
      <path d="M10.9 2.5h2.2c.7 0 1.3.48 1.46 1.16l.3 1.25c.36.15.7.35 1.02.59l1.22-.38a1.5 1.5 0 0 1 1.73.67l1.1 1.9a1.5 1.5 0 0 1-.27 1.84l-.92.87c.03.2.04.4.04.6s-.01.4-.04.6l.92.87c.51.48.62 1.25.27 1.84l-1.1 1.9a1.5 1.5 0 0 1-1.73.67l-1.22-.38c-.32.24-.66.44-1.02.59l-.3 1.25A1.5 1.5 0 0 1 13.1 21.5h-2.2a1.5 1.5 0 0 1-1.46-1.16l-.3-1.25a7.08 7.08 0 0 1-1.02-.59l-1.22.38a1.5 1.5 0 0 1-1.73-.67l-1.1-1.9a1.5 1.5 0 0 1 .27-1.84l.92-.87a4.2 4.2 0 0 1 0-1.2l-.92-.87a1.5 1.5 0 0 1-.27-1.84l1.1-1.9a1.5 1.5 0 0 1 1.73-.67l1.22.38c.32-.24.66-.44 1.02-.59l.3-1.25A1.5 1.5 0 0 1 10.9 2.5Z" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg
      className="fill-current"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4 19.25C4 15.8 6.8 13 10.25 13h3.5C17.2 13 20 15.8 20 19.25c0 .97-.78 1.75-1.75 1.75H5.75C4.78 21 4 20.22 4 19.25Z" />
    </svg>
  );
}

const adminPanelItems: NavItem[] = [
  {
    icon: <DashboardIcon />,
    name: "Dashboard",
    path: "/admin/dashboard",
  },
  {
    icon: <UsersIcon />,
    name: "Users",
    subItems: [
      {
        name: "Vendors",
        path: "/admin/vendors",
      },
      {
        name: "Customers",
        path: "/admin/customers",
      },
    ],
  },
  {
    icon: <PackageIcon />,
    name: "Marketplace",
    subItems: [
      {
        name: "Products",
        subItems: [
          {
            name: "My Products",
            path: "/admin/products",
          },
          {
            name: "Orders",
            path: "/admin/orders",
          },
        ],
      },
      {
        name: "Services",
        subItems: [
          {
            name: "My Services",
            path: "/admin/services",
          },
          {
            name: "Service Providers",
            path: "/admin/service-providers",
          },
          {
            name: "Orders",
            path: "/admin/appointments",
          },
          {
            name: "Slots",
            path: "/admin/slots",
          },
        ],
      },
      {
        name: "Restaurants",
        subItems: [
          {
            name: "My Restaurants",
            path: "/admin/restaurants",
          },
          {
            name: "Orders",
            path: "/admin/restaurant-reservations",
          },
        ],
      },
    ],
  },
  {
    icon: <CategoryIcon />,
    name: "Catalog Tools",
    subItems: [
      {
        name: "Categories",
        path: "/admin/categories",
      },
      {
        name: "Category Requests",
        path: "/admin/category-requests",
      },
      {
        name: "Coupons",
        path: "/admin/coupons",
      },
      {
        name: "Reviews",
        path: "/admin/reviews",
      },
    ],
  },
  {
    icon: <PaymentIcon />,
    name: "Payments",
    path: "/admin/payments",
  },
  {
    icon: <BellIcon />,
    name: "Notifications",
    path: "/admin/notifications",
  },
];

const adminToolItems: NavItem[] = [
  {
    icon: <ChartIcon />,
    name: "Admin Reports",
    subItems: [
      {
        name: "Sales Report",
        path: "/reports/sales",
      },
      {
        name: "Orders Report",
        path: "/reports/orders",
      },
      {
        name: "Vendor Report",
        path: "/reports/vendors",
      },
    ],
  },
  {
    icon: <SettingsIcon />,
    name: "Admin Settings",
    subItems: [
      {
        name: "General and Delivery Settings",
        path: "/settings/general",
      },
      {
        name: "Payment Settings",
        path: "/settings/payment",
      },
      {
        name: "Notification Settings",
        path: "/settings/notifications",
      },
      {
        name: "Languages",
        path: "/settings/languages",
      },
      {
        name: "Currencies",
        path: "/settings/currencies",
      },
    ],
  },
];

const vendorPanelItems: NavItem[] = [
  {
    icon: <DashboardIcon />,
    name: "Dashboard",
    path: "/vendor/dashboard",
  },
  {
    icon: <PackageIcon />,
    name: "Marketplace",
    subItems: [
      {
        name: "Products",
        subItems: [
          {
            name: "My Products",
            path: "/vendor/products",
          },
          {
            name: "Orders",
            path: "/vendor/orders",
          },
        ],
      },
      {
        name: "Services",
        subItems: [
          {
            name: "My Services",
            path: "/vendor/services",
          },
          {
            name: "Orders",
            path: "/vendor/appointments",
          },
          {
            name: "Slots",
            path: "/vendor/slots",
          },
        ],
      },
      {
        name: "Restaurants",
        subItems: [
          {
            name: "My Restaurants",
            path: "/vendor/restaurants",
          },
          {
            name: "Orders",
            path: "/vendor/restaurant-reservations",
          },
        ],
      },
    ],
  },
  {
    icon: <CategoryIcon />,
    name: "Catalog Tools",
    subItems: [
      {
        name: "Categories",
        path: "/vendor/categories",
      },
      {
        name: "Request Category",
        path: "/vendor/categories/add",
      },
      {
        name: "Coupons",
        path: "/vendor/coupons",
      },
      {
        name: "Reviews",
        path: "/vendor/reviews",
      },
    ],
  },
  {
    icon: <PaymentIcon />,
    name: "Earnings",
    path: "/vendor/earnings",
  },
  {
    icon: <BellIcon />,
    name: "Notifications",
    path: "/vendor/notifications",
  },
];

const vendorToolItems: NavItem[] = [
  {
    icon: <ChartIcon />,
    name: "Vendor Reports",
    subItems: [
      {
        name: "Sales Report",
        path: "/vendor/reports/sales",
      },
      {
        name: "Orders Report",
        path: "/vendor/reports/orders",
      },
    ],
  },
  {
    icon: <SettingsIcon />,
    name: "Vendor Settings",
    subItems: [
      {
        name: "Delivery Settings",
        path: "/settings/vendor",
      },
    ],
  },
  {
    icon: <ProfileIcon />,
    name: "Profile",
    path: "/vendor/profile",
  },
];

const AppSidebar: React.FC = () => {
  const {
    isExpanded,
    isMobileOpen,
    isHovered,
    setIsHovered,
  } = useSidebar();

  const pathname = usePathname();

  const isVendorArea =
    pathname.startsWith("/vendor") ||
    pathname === "/settings/vendor" ||
    pathname.startsWith("/settings/vendor/");

  const mainItems = isVendorArea
    ? vendorPanelItems
    : adminPanelItems;

  const toolItems = isVendorArea
    ? vendorToolItems
    : adminToolItems;

  const mainHeading = isVendorArea
    ? "Vendor Panel"
    : "Admin Panel";

  const toolsHeading = isVendorArea
    ? "Vendor Tools"
    : "Admin Tools";

  const logoLink = isVendorArea
    ? "/vendor/dashboard"
    : "/admin/dashboard";

  const [openTopMenu, setOpenTopMenu] =
    useState<OpenTopMenu | null>(null);

  const [openNestedMenu, setOpenNestedMenu] =
    useState<OpenNestedMenu | null>(null);

  const isActive = useCallback(
    (path: string) =>
      pathname === path ||
      pathname.startsWith(`${path}/`),
    [pathname]
  );

  const isSubItemActive = useCallback(
    (subItem: NavSubItem) => {
      if (
        subItem.path &&
        isActive(subItem.path)
      ) {
        return true;
      }

      return (
        subItem.subItems?.some((item) =>
          isActive(item.path)
        ) ?? false
      );
    },
    [isActive]
  );

  const isNavItemActive = useCallback(
    (navItem: NavItem) => {
      if (
        navItem.path &&
        isActive(navItem.path)
      ) {
        return true;
      }

      return (
        navItem.subItems?.some(
          isSubItemActive
        ) ?? false
      );
    },
    [isActive, isSubItemActive]
  );

  const isTopMenuOpen = (
    section: MenuSection,
    index: number
  ) =>
    openTopMenu?.section === section &&
    openTopMenu.index === index;

  const isNestedMenuOpen = (
    section: MenuSection,
    parentIndex: number,
    index: number
  ) =>
    openNestedMenu?.section === section &&
    openNestedMenu.parentIndex ===
      parentIndex &&
    openNestedMenu.index === index;

  const handleTopMenuToggle = (
    index: number,
    section: MenuSection
  ) => {
    setOpenTopMenu((currentMenu) => {
      const isCurrentMenu =
        currentMenu?.section === section &&
        currentMenu.index === index;

      if (isCurrentMenu) {
        setOpenNestedMenu(null);
        return null;
      }

      setOpenNestedMenu(null);

      return {
        section,
        index,
      };
    });
  };

  const handleNestedMenuToggle = (
    parentIndex: number,
    index: number,
    section: MenuSection
  ) => {
    setOpenNestedMenu((currentMenu) => {
      const isCurrentMenu =
        currentMenu?.section === section &&
        currentMenu.parentIndex ===
          parentIndex &&
        currentMenu.index === index;

      if (isCurrentMenu) {
        return null;
      }

      return {
        section,
        parentIndex,
        index,
      };
    });
  };

  useEffect(() => {
    let matchedTopMenu: OpenTopMenu | null =
      null;

    let matchedNestedMenu:
      | OpenNestedMenu
      | null = null;

    const menuGroups: Array<{
      section: MenuSection;
      items: NavItem[];
    }> = [
      {
        section: "main",
        items: mainItems,
      },
      {
        section: "tools",
        items: toolItems,
      },
    ];

    for (const menuGroup of menuGroups) {
      for (
        let parentIndex = 0;
        parentIndex <
        menuGroup.items.length;
        parentIndex += 1
      ) {
        const navItem =
          menuGroup.items[parentIndex];

        if (
          navItem.path &&
          isActive(navItem.path)
        ) {
          matchedTopMenu = null;
          matchedNestedMenu = null;
          break;
        }

        if (!navItem.subItems) {
          continue;
        }

        for (
          let subIndex = 0;
          subIndex <
          navItem.subItems.length;
          subIndex += 1
        ) {
          const subItem =
            navItem.subItems[subIndex];

          if (
            subItem.path &&
            isActive(subItem.path)
          ) {
            matchedTopMenu = {
              section: menuGroup.section,
              index: parentIndex,
            };

            break;
          }

          if (
            subItem.subItems?.some(
              (item) =>
                isActive(item.path)
            )
          ) {
            matchedTopMenu = {
              section: menuGroup.section,
              index: parentIndex,
            };

            matchedNestedMenu = {
              section: menuGroup.section,
              parentIndex,
              index: subIndex,
            };

            break;
          }
        }

        if (matchedTopMenu) {
          break;
        }
      }

      if (matchedTopMenu) {
        break;
      }
    }

    setOpenTopMenu(matchedTopMenu);
    setOpenNestedMenu(
      matchedNestedMenu
    );
  }, [
    pathname,
    isActive,
    mainItems,
    toolItems,
  ]);

  const renderBadge = (
    item: {
      pro?: boolean;
    },
    active: boolean
  ) => {
    if (!item.pro) {
      return null;
    }

    return (
      <span className="ml-auto flex items-center">
        <span
          className={`menu-dropdown-badge ${
            active
              ? "menu-dropdown-badge-active"
              : "menu-dropdown-badge-inactive"
          }`}
        >
          pro
        </span>
      </span>
    );
  };

  const renderMenuItems = (
    items: NavItem[],
    section: MenuSection
  ) => (
    <ul className="flex flex-col gap-4">
      {items.map((navItem, parentIndex) => {
        const topMenuOpen = isTopMenuOpen(
          section,
          parentIndex
        );

        const navItemActive =
          isNavItemActive(navItem);

        const topMenuId = `${section}-menu-${parentIndex}`;

        return (
          <li key={navItem.name}>
            {navItem.subItems ? (
              <button
                type="button"
                onClick={() =>
                  handleTopMenuToggle(
                    parentIndex,
                    section
                  )
                }
                aria-expanded={topMenuOpen}
                aria-controls={topMenuId}
                className={`menu-item group w-full cursor-pointer ${
                  navItemActive ||
                  topMenuOpen
                    ? "menu-item-active"
                    : "menu-item-inactive"
                } ${
                  !isExpanded &&
                  !isHovered
                    ? "lg:justify-center"
                    : "lg:justify-start"
                }`}
              >
                <span
                  className={
                    navItemActive ||
                    topMenuOpen
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }
                >
                  {navItem.icon}
                </span>

                {(
                  isExpanded ||
                  isHovered ||
                  isMobileOpen
                ) && (
                  <span className="menu-item-text text-left">
                    {navItem.name}
                  </span>
                )}

                {(
                  isExpanded ||
                  isHovered ||
                  isMobileOpen
                ) && (
                  <ChevronDownIcon
                    className={`ml-auto h-5 w-5 transition-transform duration-200 ${
                      topMenuOpen
                        ? "rotate-180 text-brand-500"
                        : ""
                    }`}
                  />
                )}
              </button>
            ) : navItem.path ? (
              <Link
                href={navItem.path}
                className={`menu-item group ${
                  navItemActive
                    ? "menu-item-active"
                    : "menu-item-inactive"
                }`}
              >
                <span
                  className={
                    navItemActive
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }
                >
                  {navItem.icon}
                </span>

                {(
                  isExpanded ||
                  isHovered ||
                  isMobileOpen
                ) && (
                  <span className="menu-item-text text-left">
                    {navItem.name}
                  </span>
                )}
              </Link>
            ) : null}

            {navItem.subItems &&
            (
              isExpanded ||
              isHovered ||
              isMobileOpen
            ) ? (
              <div
                id={topMenuId}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  topMenuOpen
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="ml-9 mt-2 space-y-1">
                    {navItem.subItems.map(
                      (
                        subItem,
                        subIndex
                      ) => {
                        const subItemActive =
                          isSubItemActive(
                            subItem
                          );

                        const nestedMenuOpen =
                          isNestedMenuOpen(
                            section,
                            parentIndex,
                            subIndex
                          );

                        const nestedMenuId = `${topMenuId}-submenu-${subIndex}`;

                        if (
                          subItem.subItems
                        ) {
                          return (
                            <li
                              key={
                                subItem.name
                              }
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  handleNestedMenuToggle(
                                    parentIndex,
                                    subIndex,
                                    section
                                  )
                                }
                                aria-expanded={
                                  nestedMenuOpen
                                }
                                aria-controls={
                                  nestedMenuId
                                }
                                className={`menu-dropdown-item flex w-full items-center text-left ${
                                  subItemActive ||
                                  nestedMenuOpen
                                    ? "menu-dropdown-item-active"
                                    : "menu-dropdown-item-inactive"
                                }`}
                              >
                                <span>
                                  {
                                    subItem.name
                                  }
                                </span>

                                <ChevronDownIcon
                                  className={`ml-auto h-4 w-4 transition-transform duration-200 ${
                                    nestedMenuOpen
                                      ? "rotate-180 text-brand-500"
                                      : ""
                                  }`}
                                />
                              </button>

                              <div
                                id={
                                  nestedMenuId
                                }
                                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                                  nestedMenuOpen
                                    ? "grid-rows-[1fr]"
                                    : "grid-rows-[0fr]"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <ul className="ml-3 mt-1 space-y-1 border-l border-gray-200 pl-3 dark:border-gray-800">
                                    {subItem.subItems.map(
                                      (
                                        leafItem
                                      ) => {
                                        const leafItemActive =
                                          isActive(
                                            leafItem.path
                                          );

                                        return (
                                          <li
                                            key={
                                              leafItem.path
                                            }
                                          >
                                            <Link
                                              href={
                                                leafItem.path
                                              }
                                              className={`menu-dropdown-item ${
                                                leafItemActive
                                                  ? "menu-dropdown-item-active"
                                                  : "menu-dropdown-item-inactive"
                                              }`}
                                            >
                                              <span>
                                                {
                                                  leafItem.name
                                                }
                                              </span>

                                              {renderBadge(
                                                leafItem,
                                                leafItemActive
                                              )}
                                            </Link>
                                          </li>
                                        );
                                      }
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </li>
                          );
                        }

                        if (!subItem.path) {
                          return null;
                        }

                        return (
                          <li
                            key={
                              subItem.path
                            }
                          >
                            <Link
                              href={
                                subItem.path
                              }
                              className={`menu-dropdown-item ${
                                subItemActive
                                  ? "menu-dropdown-item-active"
                                  : "menu-dropdown-item-inactive"
                              }`}
                            >
                              <span>
                                {
                                  subItem.name
                                }
                              </span>

                              {renderBadge(
                                subItem,
                                subItemActive
                              )}
                            </Link>
                          </li>
                        );
                      }
                    )}
                  </ul>
                </div>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
      className={`fixed left-0 top-0 z-50 mt-16 flex h-screen flex-col border-r border-gray-200 bg-white px-5 text-gray-900 transition-all duration-300 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:mt-0 ${
        isExpanded || isMobileOpen
          ? "w-[290px]"
          : isHovered
            ? "w-[290px]"
            : "w-[90px]"
      } ${
        isMobileOpen
          ? "translate-x-0"
          : "-translate-x-full"
      } lg:translate-x-0`}
      onMouseEnter={() => {
        if (!isExpanded) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() =>
        setIsHovered(false)
      }
    >
      <div
        className={`flex py-8 ${
          !isExpanded && !isHovered
            ? "lg:justify-center"
            : "justify-start"
        }`}
      >
        <Link href={logoLink}>
          {isExpanded ||
          isHovered ||
          isMobileOpen ? (
            <>
              <Image
                className="dark:hidden"
                src="/images/oreya-logo.svg"
                alt="Oreya"
                width={150}
                height={40}
              />

              <Image
                className="hidden dark:block"
                src="/images/oreya-logo.svg"
                alt="Oreya"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/images/oreya-logo.svg"
              alt="Oreya"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 flex text-xs uppercase leading-[20px] text-gray-400 ${
                  !isExpanded &&
                  !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded ||
                isHovered ||
                isMobileOpen ? (
                  mainHeading
                ) : (
                  <HorizontaLDots />
                )}
              </h2>

              {renderMenuItems(
                mainItems,
                "main"
              )}
            </div>

            <div>
              <h2
                className={`mb-4 flex text-xs uppercase leading-[20px] text-gray-400 ${
                  !isExpanded &&
                  !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded ||
                isHovered ||
                isMobileOpen ? (
                  toolsHeading
                ) : (
                  <HorizontaLDots />
                )}
              </h2>

              {renderMenuItems(
                toolItems,
                "tools"
              )}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;