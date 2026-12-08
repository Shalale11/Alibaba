"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Contact,
  Handshake,
  Smartphone,
  Car,
  Sailboat,
  Bus,
  Footprints,
  CreditCard,
  BusFront,
  Luggage,
  ChevronLeft,
  ChevronDown,
  ArrowLeftRight,
  Search,
  House,
  Hotel,
  TrainFront,
  PlaneIcon,
  PlaneTakeoff,
  Torus,
  type LucideIcon,
} from "lucide-react";

/* ───────────────────────── سایر خدمات ───────────────────────── */

type OtherService = {
  label: string;
  icon: LucideIcon;
  badge?: string;
  disabled?: boolean;
  href?: string;
};

const otherServices: OtherService[] = [
  { label: "بیمه سفر", icon: ShieldCheck, href: "#" },
  { label: "ویزا", icon: Contact, href: "#" },
  { label: "تشریفات فرودگاهی", icon: Handshake, href: "#" },
  { label: "e-SIM", icon: Smartphone, href: "#" },
  { label: "اجاره خودرو", icon: Car, href: "#" },
  { label: "تفریحات", icon: Sailboat, href: "#" },
  { label: "اتوبوس دربستی", icon: Bus, href: "#" },
  { label: "لوازم سفر", icon: Footprints, badge: "تا ۱۰ درصد", href: "#" },
  { label: "سفرکارت (سازمانی)", icon: CreditCard, href: "#" },
  { label: "ترنسفر", icon: BusFront, href: "#" },
  { label: "سیم کارت ترکیه", icon: Smartphone, href: "#" },
  { label: "بار اضافه (خارج)", icon: Luggage, disabled: true },
];

function OtherServices() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // چون صفحه راست‌چین است، اسکرول به چپ یعنی دیدن آیتم‌های بعدی
  const scrollNext = () => {
    scrollRef.current?.scrollBy({ left: -320, behavior: "smooth" });
  };

  return (
    <section dir="rtl" className="w-full pt-6">
      <h2 className="mb-4 text-lg font-bold text-gray-800">سایر خدمات علی بابا</h2>

      <div className="relative">
        <div
          ref={scrollRef}
          className="flex flex-row flex-nowrap gap-4 overflow-x-auto pt-3 pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {otherServices.map((s) => {
            const Icon = s.icon;
            const content = (
              <>
                <div className="relative flex h-15 w-15 items-center justify-center rounded-2xl border border-gray-200 bg-white/70">
                  {s.badge && (
                    <span className="absolute -top-3 left-0 whitespace-nowrap rounded bg-green-50 px-1 text-[10px] text-green-600">
                      {s.badge}
                    </span>
                  )}
                  <Icon size={26} strokeWidth={1.6} className="text-gray-800" />
                </div>
                <span className="text-center text-xs leading-5 text-gray-700">
                  {s.label}
                </span>
              </>
            );

            return s.disabled ? (
              <div
                key={s.label}
                className="flex w-21 shrink-0 flex-col items-center gap-2 opacity-40"
              >
                {content}
              </div>
            ) : (
              <a
                key={s.label}
                href={s.href}
                className="flex w-21 shrink-0 flex-col items-center gap-2 transition hover:-translate-y-0.5"
              >
                {content}
              </a>
            );
          })}
        </div>

        {/* دکمهٔ فلش سمت چپ */}
        <button
          type="button"
          onClick={scrollNext}
          aria-label="خدمات بعدی"
          className="absolute left-0 top-4.5 flex h-8 w-8 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
        >
          <ChevronLeft size={20} />
        </button>
      </div>
    </section>
  );
}

/* ───────────────────────── صفحه اصلی ───────────────────────── */

type ServiceKey =
  | "پرواز داخلی"
  | "پرواز خارجی"
  | "قطار"
  | "اتوبوس"
  | "تور"
  | "هتل"
  | "ویلا و اقامتگاه";

const services = [
  { name: "پرواز داخلی", icon: PlaneIcon },
  { name: "پرواز خارجی", icon: PlaneTakeoff },
  { name: "قطار", icon: TrainFront },
  { name: "اتوبوس", icon: BusFront },
  { name: "تور", icon: Torus },
  { name: "هتل", icon: Hotel },
  { name: "ویلا و اقامتگاه", icon: House },
] as const;

const fieldBox =
  "flex min-w-27.5 flex-1 flex-col justify-center overflow-hidden rounded-xl border border-gray-200 bg-white px-3";
const fieldLabel = "block text-[10px] leading-none text-gray-400";
const fieldInput =
  "w-full min-w-0 bg-transparent p-0 text-xs leading-tight outline-none";

export default function Home() {
  const [activeService, setActiveService] =
    useState<ServiceKey>("پرواز داخلی");

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [tripType, setTripType] = useState("رفت و برگشت");
  const [tripMenuOpen, setTripMenuOpen] = useState(false);
  const tripMenuRef = useRef<HTMLDivElement>(null);
  const isOneWay = tripType === "یک طرفه" && activeService !== "هتل";

  // بستن منوی نوع سفر با کلیک بیرون از آن
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        tripMenuRef.current &&
        !tripMenuRef.current.contains(e.target as Node)
      ) {
        setTripMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSearch = () => {
    if (!destination) {
      alert("لطفاً مقصد را وارد کنید");
      return;
    }

    if (activeService !== "هتل" && !origin) {
      alert("لطفاً مبدأ را وارد کنید");
      return;
    }

    if (activeService !== "هتل" && origin === destination) {
      alert("مبدأ و مقصد نمی‌توانند یکسان باشند");
      return;
    }

    if (!departureDate) {
      alert("لطفاً تاریخ سفر را انتخاب کنید");
      return;
    }

    alert("فرم جستجو آماده است");
  };

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#292929]">
      {/* Header */}
      <header className="w-full border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <img
              src="/images/alibaba-logo.svg"
              alt="علی‌بابا"
              className="h-10 w-auto"
            />
          </div>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            {[
              { title: "بلیط هواپیما", dropdown: true },
              { title: "بلیط قطار", dropdown: false },
              { title: "بلیط اتوبوس", dropdown: false },
              { title: "اقامت", dropdown: true },
              { title: "تور", dropdown: true },
              { title: "ویزا", dropdown: false },
              { title: "پنل آژانسی", dropdown: false },
              { title: "بیشتر", dropdown: true },
            ].map((item) => (
              <button
                key={item.title}
                className="flex items-center gap-1 whitespace-nowrap text-gray-700 hover:text-blue-600"
              >
                {item.title}
                {item.dropdown && <ChevronDown size={14} />}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6 text-sm text-[#4b5563]">
            <a href="#" className="flex items-center gap-2 whitespace-nowrap hover:text-blue-600">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5ZM12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9Zm.242 12.634a.72.72 0 0 0-.72.72v.36a.72.72 0 0 0 .636.715l.084.005a.72.72 0 0 0 .72-.72v-.36a.72.72 0 0 0-.72-.72Zm-.285-9.068c-.5 0-.943.07-1.33.208a2.664 2.664 0 0 0-.98.592c-.264.258-.467.57-.605.937a3.48 3.48 0 0 0-.206 1.229c0 .354.054.683.164.99.108.308.257.6.441.878.185.279.394.541.629.788.232.247.475.488.724.721.286.266.48.565.578.897.1.334.147.693.147 1.078h1.445a6.226 6.226 0 0 0-.079-.96 2.803 2.803 0 0 0-.226-.726 3.122 3.122 0 0 0-.41-.636 11.256 11.256 0 0 0-.627-.69 56.686 56.686 0 0 0-.511-.519 3.796 3.796 0 0 1-.43-.507 2.073 2.073 0 0 1-.403-1.268c0-.546.144-.973.43-1.283.287-.31.703-.464 1.25-.464.228 0 .448.03.659.09.21.059.396.153.56.28a1.4 1.4 0 0 1 .395.484c.1.195.148.428.148.698h1.444a2.797 2.797 0 0 0-.258-1.186 2.65 2.65 0 0 0-.678-.885 3.035 3.035 0 0 0-1.01-.555 4.033 4.033 0 0 0-1.26-.191Z"
                />
              </svg>
              <span>مرکز پشتیبانی</span>
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap hover:text-blue-600">
              <svg viewBox="0 0 24 24" width="1.5em" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M13.875 1.5a1.5 1.5 0 0 1 1.496 1.388l.004.112v1.5h1.875a2.25 2.25 0 0 1 2.246 2.118l.004.132V18a2.25 2.25 0 0 1-2.118 2.246l-.132.004h-.375V21a.75.75 0 0 1-1.495.087L15.375 21v-.75h-4.97a3.001 3.001 0 0 1-2.755 2.246l-.15.004a3 3 0 0 1-2.25-4.984V6.75a2.25 2.25 0 0 1 2.118-2.246L7.5 4.5h1.875V3a1.5 1.5 0 0 1 1.388-1.496l.112-.004h3ZM7.5 18a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm9.75-12H7.5a.75.75 0 0 0-.745.663l-.005.087v9.845a3.004 3.004 0 0 1 3.655 2.155h6.845a.75.75 0 0 0 .745-.663L18 18V6.75a.75.75 0 0 0-.663-.745L17.25 6Zm-3 2.25a.75.75 0 0 1 .745.663L15 9v6.75a.75.75 0 0 1-1.495.088l-.005-.088V9a.75.75 0 0 1 .75-.75Zm-3.75 0a.75.75 0 0 1 .745.663L11.25 9v6.75a.75.75 0 0 1-1.495.088l-.005-.088V9a.75.75 0 0 1 .75-.75ZM13.875 3h-3v1.5h3V3Z"
                />
              </svg>
              <span>سفرهای من</span>
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap hover:text-blue-600">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="ml-1 text-grays-500">
                <path
                  fillRule="evenodd"
                  d="M17.25 12.75A3.75 3.75 0 0 1 21 16.5v3.75a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75V16.5a3.75 3.75 0 0 1 3.75-3.75h10.5Zm0 1.5H6.75A2.25 2.25 0 0 0 4.5 16.5v3h15v-3a2.25 2.25 0 0 0-2.118-2.246l-.132-.004ZM12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 1 1 0-9Zm0 1.5a3 3 0 1 0-.001 5.999A3 3 0 0 0 12 4.5Z"
                />
              </svg>
              <span>ورود یا ثبت‌نام</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="mt-0 w-full">
        <div className="relative h-57.5 w-full overflow-hidden md:h-90">
          <img
            src="/images/hero-banner.png"
            alt="سفر با علی‌بابا"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Main Search Box */}
      <section className="relative z-10 mx-auto -mt-9 w-[calc(100%-32px)] max-w-none rounded-2xl border border-gray-200 bg-white p-4 md:-mt-14 md:w-[calc(100%-64px)] md:p-6">
        {/* Service Tabs */}
        <div className="flex w-full flex-nowrap items-center justify-between gap-2 border-b border-gray-100 pb-5">
          {services.map((service) => {
            const Icon = service.icon;
            const selected = activeService === service.name;

            return (
              <button
                key={service.name}
                onClick={() => setActiveService(service.name)}
                className={`relative flex flex-col items-center justify-center gap-2 border-b-2 pb-3 text-sm transition ${
                  selected
                    ? "border-blue-600 font-bold text-blue-600"
                    : "border-transparent text-gray-600 hover:text-blue-600"
                }`}
              >
                <Icon size={20} />
                {service.name}

                {service.name === "ویلا و اقامتگاه" && (
                  <span className="absolute -top-3 -left-2 rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-bold text-green-700">
                    ویژه
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search Title and Trip Type */}
        <div className="flex flex-col items-start gap-3 py-6">
          <h2 className="text-base font-bold">جستجوی {activeService}</h2>

          {activeService !== "هتل" && (
            <div ref={tripMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setTripMenuOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={tripMenuOpen}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
              >
                {tripType}
                <ChevronDown
                  size={14}
                  className={`transition ${tripMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {tripMenuOpen && (
                <ul
                  role="listbox"
                  className="absolute right-0 z-20 mt-1 w-full min-w-32 overflow-hidden rounded-lg border border-gray-200 bg-white text-sm shadow-md"
                >
                  {["رفت و برگشت", "یک طرفه"].map((type) => (
                    <li key={type}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={tripType === type}
                        onClick={() => {
                          setTripType(type);
                          setTripMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-right transition hover:bg-gray-50 ${
                          tripType === type
                            ? "font-bold text-blue-600"
                            : "text-gray-700"
                        }`}
                      >
                        {type}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Search Form: همه در یک ردیف */}
        <div className="flex h-[1cm] flex-row flex-nowrap items-stretch gap-2 overflow-x-auto">
          {/* Origin and Destination */}
          {activeService !== "هتل" ? (
            <div className="relative flex min-w-0 flex-2 rounded-xl border border-gray-200 bg-white">
              <div className="flex min-w-0 flex-1 flex-col justify-center px-3 pl-6">
                <label className={fieldLabel}>مبدأ (شهر)</label>
                <input
                  className={fieldInput}
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="مبدأ (شهر)"
                />
              </div>

              <button
                type="button"
                onClick={swapCities}
                aria-label="جابه‌جایی مبدأ و مقصد"
                className="absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-blue-600 hover:bg-gray-50"
              >
                <ArrowLeftRight size={16} />
              </button>

              <div className="flex min-w-0 flex-1 flex-col justify-center px-3 pr-6">
                <label className={fieldLabel}>مقصد (شهر)</label>
                <input
                  className={fieldInput}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="مقصد (شهر)"
                />
              </div>
            </div>
          ) : (
            <div className={`${fieldBox} flex-2`}>
              <label className={fieldLabel}>مقصد یا نام هتل</label>
              <input
                className={fieldInput}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="شهر یا نام هتل"
              />
            </div>
          )}

          {/* Departure and Return Dates: یک باکس با خط وسط */}
          <div className="flex min-w-0 flex-[1.6] overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="flex min-w-0 flex-1 flex-col justify-center px-3">
              <label className={fieldLabel}>
                {activeService === "هتل" ? "تاریخ ورود" : "تاریخ رفت"}
              </label>
              <input
                type="date"
                className={fieldInput}
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>

            <div className="my-2 border-r border-gray-200" />

            <div
              className={`flex min-w-0 flex-1 flex-col justify-center px-3 ${
                isOneWay ? "bg-gray-50 opacity-50" : ""
              }`}
            >
              <label className={fieldLabel}>
                {activeService === "هتل" ? "تاریخ خروج" : "تاریخ برگشت"}
              </label>
              <input
                type="date"
                className={fieldInput}
                disabled={isOneWay}
                min={departureDate}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>

          {/* Passengers */}
          <div className={fieldBox}>
            <label className={fieldLabel}>مسافران</label>
            <select
              className={fieldInput}
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6].map((number) => (
                <option key={number} value={number}>
                  {number} نفر
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <button
            type="button"
            onClick={handleSearch}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffc900] px-8 text-sm font-bold text-gray-900 transition hover:bg-yellow-400"
          >
            <Search size={16} />
            جستجو
          </button>
        </div>

        {/* Other Services */}
        <OtherServices />
      </section>
    </main>
  );
}
