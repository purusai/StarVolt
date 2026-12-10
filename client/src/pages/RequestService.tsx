
import { FormEvent, useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  User,
  Phone,
  Refrigerator,
  MapPin,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  Clock3,
  Wrench,
  MessageCircle,
  Send,
} from "lucide-react";

// ======================================================
// ENVIRONMENT CONFIGURATION
// ======================================================

const WHATSAPP_NUMBER = (
  import.meta.env.VITE_CLIENT_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : null;

// ======================================================
// SERVICE CATALOG
// ======================================================

const SERVICE_CATALOG = [
  {
    id: "ac",
    name: "Air Conditioner (AC)",
    services: [
      { name: "Repair " },
      { name: "AC Jet Service" },
      { name: "AC Foam Jet Service" },
      { name: "AC Installation" },
      { name: "AC Uninstallation" },
      { name: "Combined Installation & Uninstallation" },
      { name: "Gas Charging & Leakage Testing (R22 / R32 / R410)" },
    ],
  },
  {
    id: "tv",
    name: "LED / LCD & Smart TV",
    services: [
      { name: "Repair " },
      { name: "TV Installation (up to 42 inch)" },
      { name: "TV Uninstallation (up to 42 inch)" },
      { name: "LED / LCD & Smart TV Services & Diagnostics" },
    ],
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    services: [
      { name: "Repair " },
      { name: "Installation" },
      { name: "Deep Clean Service" },
    ],
  },
  {
    id: "refrigerator",
    name: "Refrigerator (Fridge)",
    services: [
      { name: "Repair " },
      { name: "Single Door Cleaning" },
      { name: "Double Door Cleaning" },
    ],
  },
  // {
  //   id: "chimney",
  //   name: "Kitchen Chimney",
  //   services: [
  //     { name: "Repair Visiting Charge" },
  //     { name: "Regular Clean" },
  //     { name: "Deep Clean" },
  //   ],
  // },
  {
    id: "geyser",
    name: "Geyser / Water Heater",
    services: [
      { name: "Repair" },
      { name: "Deep Clean" },
    ],
  },
];

// ======================================================
// STYLES
// ======================================================

const inputClass =
  "w-full min-w-0 rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 hover:border-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-neutral-800";

// ======================================================
// UTILITIES
// ======================================================

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// ======================================================
// REQUEST SERVICE COMPONENT
// ======================================================

export default function RequestService() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    selectedService: "",
    applianceBrand: "",
    applianceModel: "",
    problemDescription: "",
    serviceAddress: "",
    preferredDate: "",
  });

  const [error, setError] = useState("");

  // Resolve selected appliance and service
  const selectedCatalogItem = useMemo(() => {
    if (!form.selectedService) return null;

    const [categoryId, serviceName] =
      form.selectedService.split("::");

    const category = SERVICE_CATALOG.find(
      (item) => item.id === categoryId
    );

    const service = category?.services.find(
      (item) => item.name === serviceName
    );

    return category && service
      ? { category, service }
      : null;
  }, [form.selectedService]);

  // Handle form changes
  const change = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  // ====================================================
  // FORM SUBMISSION
  // ====================================================

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!WHATSAPP_NUMBER) {
      setError(
        "WhatsApp support is currently unavailable. Please contact us through another channel."
      );
      return;
    }

    if (!selectedCatalogItem) {
      setError("Please select an appliance and service.");
      return;
    }

    const message = `
*NEW SERVICE REQUEST*
*StarVolt Solutions*

------------------------------
*CUSTOMER DETAILS*
------------------------------
Name: ${form.name.trim()}
Phone: ${form.phone.trim()}
Email: ${form.email.trim() || "Not provided"}

------------------------------
*APPLIANCE DETAILS*
------------------------------
Appliance: ${selectedCatalogItem.category.name}
Requested Service: ${selectedCatalogItem.service.name}
Brand: ${form.applianceBrand.trim() || "Not provided"}
Model: ${form.applianceModel.trim() || "Not provided"}

------------------------------
*PROBLEM DESCRIPTION*
------------------------------
${form.problemDescription.trim()}

------------------------------
*SERVICE LOCATION*
------------------------------
Address: ${form.serviceAddress.trim()}
Preferred Date: ${form.preferredDate || "Flexible"}

------------------------------
Please contact me regarding this service request.

Thank you.
    `.trim();

    const whatsappUrl =
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

    const whatsappWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!whatsappWindow) {
      window.location.href = whatsappUrl;
    }
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl">

        {/* PAGE HEADING */}

        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-black">
            <Wrench size={14} />
            Book a repair
          </span>

          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
            Request a service
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
            Tell us what needs attention. Fill in the details
            below and send your request directly to our
            WhatsApp support team.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-10">

          {/* MAIN FORM */}

          <form
            onSubmit={submit}
            className="min-w-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xl shadow-black/[0.04]"
          >
            <div className="border-b border-neutral-200 px-5 py-6 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white">
                  <ClipboardList size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-black sm:text-xl">
                    Repair request details
                  </h2>
                  <p className="mt-1 text-xs text-neutral-500">
                    Fields marked with * are required.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8 p-5 sm:p-8">

              {/* CUSTOMER INFORMATION */}

              <section>
                <div className="mb-5 flex items-center gap-2">
                  <User size={17} className="text-neutral-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black">
                    Contact information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={change}
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={change}
                      required
                      minLength={7}
                      autoComplete="tel"
                      placeholder="Enter your contact number"
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className={labelClass}>
                      Email address
                      <span className="ml-2 font-normal text-neutral-400">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={change}
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              <div className="h-px bg-neutral-100" />

              {/* APPLIANCE SELECTION */}

              <section>
                <div className="mb-5 flex items-center gap-2">
                  <Refrigerator size={17} className="text-neutral-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black">
                    Appliance & service
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="selectedService"
                    className={labelClass}
                  >
                    Appliance / service *
                  </label>

                  <select
                    id="selectedService"
                    name="selectedService"
                    value={form.selectedService}
                    onChange={change}
                    required
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">
                      Select an appliance and service
                    </option>

                    {SERVICE_CATALOG.map((category) => (
                      <optgroup
                        key={category.id}
                        label={category.name}
                      >
                        {category.services.map((service) => (
                          <option
                            key={`${category.id}-${service.name}`}
                            value={`${category.id}::${service.name}`}
                          >
                            {service.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  <p className="mt-2 text-xs leading-5 text-neutral-500">
                    Choose your appliance and the specific service required.
                  </p>
                </div>

                {selectedCatalogItem && (
                  <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
                    <p className="text-xs text-neutral-500">
                      Selected appliance
                    </p>
                    <p className="mt-1 text-sm font-semibold text-black">
                      {selectedCatalogItem.category.name}
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      {selectedCatalogItem.service.name}
                    </p>
                  </div>
                )}

                {/* <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="applianceBrand" className={labelClass}>
                      Appliance brand
                      <span className="ml-2 font-normal text-neutral-400">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="applianceBrand"
                      name="applianceBrand"
                      value={form.applianceBrand}
                      onChange={change}
                      placeholder="e.g. LG, Samsung, Whirlpool"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="applianceModel" className={labelClass}>
                      Model number
                      <span className="ml-2 font-normal text-neutral-400">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="applianceModel"
                      name="applianceModel"
                      value={form.applianceModel}
                      onChange={change}
                      placeholder="Enter model number"
                      className={inputClass}
                    />
                  </div>
                </div> */}
              </section> 

              <div className="h-px bg-neutral-100" />

              {/* PROBLEM DESCRIPTION */}

              <section>
                <div className="mb-5 flex items-center gap-2">
                  <Wrench size={17} className="text-neutral-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black">
                    Problem details
                  </h3>
                </div>

                <label
                  htmlFor="problemDescription"
                  className={labelClass}
                >
                  Describe the problem *
                </label>

                <textarea
                  id="problemDescription"
                  name="problemDescription"
                  value={form.problemDescription}
                  onChange={change}
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Briefly describe the issue with your appliance..."
                  className={`${inputClass} min-h-28 resize-y leading-6`}
                />
              </section>

              <div className="h-px bg-neutral-100" />

              {/* SERVICE ADDRESS */}

              <section>
                <div className="mb-5 flex items-center gap-2">
                  <MapPin size={17} className="text-neutral-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black">
                    Service location
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="serviceAddress"
                      className={labelClass}
                    >
                      Complete service address *
                    </label>

                    <textarea
                      id="serviceAddress"
                      name="serviceAddress"
                      value={form.serviceAddress}
                      onChange={change}
                      required
                      minLength={5}
                      rows={3}
                      autoComplete="street-address"
                      placeholder="House number, street, area, city and PIN code"
                      className={`${inputClass} resize-y leading-6`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDate"
                      className={labelClass}
                    >
                      Preferred date
                      <span className="ml-2 font-normal text-neutral-400">
                        (Optional)
                      </span>
                    </label>

                    <input
                      id="preferredDate"
                      type="date"
                      name="preferredDate"
                      value={form.preferredDate}
                      onChange={change}
                      min={getLocalDate()}
                      className={`${inputClass} cursor-pointer`}
                    />
                  </div>
                </div>
              </section>

              {/* ERROR */}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <div className="border-t border-neutral-100 pt-6">
                <button
                  type="submit"
                  disabled={!WHATSAPP_NUMBER}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-black/15 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-72"
                >
                  <MessageCircle size={19} />
                  Send request via WhatsApp
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-neutral-500">
                  <ShieldCheck
                    size={15}
                    className="mt-0.5 shrink-0"
                  />
                  Your form details will be prepared in a WhatsApp
                  message. Review and press Send in WhatsApp to
                  submit your request.
                </p>
              </div>
            </div>
          </form>

          {/* INFORMATION SIDEBAR */}

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-black p-6 text-white sm:p-7">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <MessageCircle size={24} />
              </div>

              <h2 className="text-xl font-bold leading-snug">
                Book your service directly through WhatsApp.
              </h2>

              <p className="mt-3 text-sm leading-7 text-neutral-300">
                No account creation or complicated booking
                process. Just fill in your details and send
                your request to our support team.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex gap-3">
                  <ClipboardList
                    size={20}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Easy booking
                    </p>
                    <p className="mt-1 text-xs leading-5 text-neutral-400">
                      Fill in your service requirements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Send
                    size={20}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Direct WhatsApp contact
                    </p>
                    <p className="mt-1 text-xs leading-5 text-neutral-400">
                      Your request opens directly in our WhatsApp chat.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock3
                    size={20}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Quick follow-up
                    </p>
                    <p className="mt-1 text-xs leading-5 text-neutral-400">
                      Our team can follow up with you about your request.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WHATSAPP CONTACT CARD */}

            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-black">
                  <Phone size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-black">
                    WhatsApp support
                  </p>

                  {WHATSAPP_URL ? (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm text-neutral-600 hover:text-black"
                    >
                      +{WHATSAPP_NUMBER}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-neutral-500">
                      Currently unavailable
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* COPYRIGHT */}

        <p className="mt-10 text-center text-xs text-neutral-400">
          © {new Date().getFullYear()} StarVolt Solutions. All rights reserved.
        </p>
      </div>
    </main>
  );
}
