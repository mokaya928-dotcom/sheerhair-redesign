import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, ChevronRight, Mail, MapPin, Phone, Ruler } from "lucide-react";
import { getSheerPage } from "@/data/sheerhair/pages";
import { SHEER_SITE } from "@/data/sheerhair/site";

export function generateStaticParams() {
  return [{ slug: "fittings" }, { slug: "size-guide" }, { slug: "wholesale" }];
}

export default async function SheerInfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pageData = getSheerPage(slug);
  if (!pageData) notFound();

  return (
    <div className="bg-white">
      <div className="border-b border-[#EBEBEB] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#666666]">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-[#232323] uppercase">{pageData.title}</span>
          </nav>
          <h1 className="mt-4 text-[24px] font-bold tracking-[0.06em] text-[#232323] uppercase sm:text-[28px]">
            {pageData.title}
          </h1>
          <p className="mt-1.5 text-[12.5px] text-[#666666]">{pageData.subtitle}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
        {slug === "fittings" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-[#EBEBEB] bg-white p-6 sm:p-8">
              <span className="inline-block bg-[#E1E1D7] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#232323] uppercase">
                FITTING &amp; STYLING
              </span>
              <h2 className="mt-4 text-[20px] font-bold tracking-[0.04em] text-[#232323] uppercase">
                Book Your Salon Appointment
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-[#3C3C3C]">
                To schedule a fitting at our salon please click the link below-
              </p>
              <a
                href={SHEER_SITE.footer.contact.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-11 items-center gap-2 bg-[#232323] px-6 text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-black"
              >
                <Calendar className="h-4 w-4" />
                <span>Schedule Fitting &amp; Styling</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <p className="mt-3 text-[11px] text-[#868686] break-all">
                Direct booking link: {SHEER_SITE.footer.contact.bookingUrl}
              </p>
            </div>

            <div className="lg:col-span-5 border border-[#EBEBEB] bg-[#FAFAFA] p-6 sm:p-8 space-y-4">
              <h3 className="text-[12px] font-bold tracking-[0.12em] text-[#232323] uppercase">
                Salon Location &amp; Contact
              </h3>
              <p className="flex items-start gap-2.5 text-[12.5px] text-[#3C3C3C]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#232323]" />
                <span>{SHEER_SITE.footer.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[12.5px] text-[#3C3C3C]">
                <Phone className="h-4 w-4 shrink-0 text-[#232323]" />
                <span>{SHEER_SITE.footer.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[12.5px] text-[#3C3C3C]">
                <Mail className="h-4 w-4 shrink-0 text-[#232323]" />
                <span>{SHEER_SITE.footer.contact.email}</span>
              </p>
            </div>
          </div>
        )}

        {slug === "size-guide" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="border border-[#EBEBEB] bg-white p-6">
                <div className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-[#232323]" />
                  <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                    Wig Cap Size Measurements
                  </h2>
                </div>
                <table className="mt-4 w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[#EBEBEB] bg-[#FAFAFA] text-[10.5px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                      <th className="px-3 py-2.5">Cap Size</th>
                      <th className="px-3 py-2.5">Circumference</th>
                      <th className="px-3 py-2.5">Ear to Ear</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EBEBEB] text-[#3C3C3C]">
                    <tr>
                      <td className="px-3 py-2.5 font-semibold text-[#232323]">Small</td>
                      <td className="px-3 py-2.5">21.5&quot;</td>
                      <td className="px-3 py-2.5">11.5&quot;</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold text-[#232323]">Medium (Standard)</td>
                      <td className="px-3 py-2.5">22.5&quot;</td>
                      <td className="px-3 py-2.5">12.5&quot;</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold text-[#232323]">Large</td>
                      <td className="px-3 py-2.5">23.5&quot;</td>
                      <td className="px-3 py-2.5">13.5&quot;</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border border-[#EBEBEB] bg-white p-6">
                <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                  HD Lace Closures &amp; Frontals
                </h2>
                <div className="mt-4 space-y-3 text-[12px]">
                  {[
                    { name: "2*6 HD CLOSURE", detail: "Middle part kim-k lace closure (16\"–20\")", href: "/products/2-6-hd-closure" },
                    { name: "5*5 HD CLOSURE", detail: "Versatile 5×5 square lace parting (16\"–20\")", href: "/products/5-5-hd-closure" },
                    { name: "7*7 HD CLOSURE", detail: "Wide 7×7 deep parting space (16\"–20\")", href: "/products/7-7-hd-closure" },
                    { name: "13*6 HD LACE FRONTAL", detail: "Ear-to-ear hairline & deep 6\" parting (16\"–22\")", href: "/products/13-6-hd-lace-frontal" },
                  ].map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center justify-between border border-[#EBEBEB] bg-[#FAFAFA] px-4 py-3 transition hover:border-[#232323]"
                    >
                      <div>
                        <p className="font-bold text-[#232323] uppercase">{item.name}</p>
                        <p className="text-[#666666]">{item.detail}</p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#232323]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border border-[#EBEBEB] bg-[#FAFAFA] p-6">
              <h2 className="text-[14px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                Available Lengths Across Bundles &amp; Units
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {[
                  { len: "14\" – 16\"", note: "Shoulder / Collarbone Bob (e.g. Mariah 16\")" },
                  { len: "18\" – 20\"", note: "Mid-Back Everyday Length (e.g. Ella 18\", Trina 20\")" },
                  { len: "22\" – 24\"", note: "Bra-Strap / Full Glam (e.g. Gabriella 22\", Rochelle 24\")" },
                  { len: "26\" – 28\"", note: "Waist Length Statement (e.g. Kamil 28\")" },
                  { len: "30\" – 32\"", note: "Lower Back / Ultra Long (e.g. Kate 32\", Kiesha 32\")" },
                ].map((l) => (
                  <div key={l.len} className="border border-[#EBEBEB] bg-white p-3.5">
                    <p className="text-[14px] font-bold text-[#232323]">{l.len}</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#666666]">{l.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {slug === "wholesale" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-[#EBEBEB] bg-white p-6 sm:p-8">
              <span className="inline-block bg-[#E1E1D7] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#232323] uppercase">
                TRADE &amp; SALON PARTNERSHIPS
              </span>
              <h2 className="mt-4 text-[20px] font-bold tracking-[0.04em] text-[#232323] uppercase">
                SHEERHAIR Wholesale Program
              </h2>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[#666666]">
                Interested in stocking Raw Vietnamese Double Drawn bundles, Raw Indonesian Single Drawn bundles, HD Frontals, or Sheer Hair Care products for your salon or retail storefront? Contact our trade desk directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SHEER_SITE.footer.contact.email}?subject=SHEERHAIR%20Wholesale%20Inquiry`}
                  className="inline-flex h-11 items-center gap-2 bg-[#232323] px-6 text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-black"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Wholesale Desk</span>
                </a>
                <Link
                  href="/collections/raw-bundles"
                  className="inline-flex h-11 items-center gap-2 border border-[#232323] bg-white px-6 text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase hover:bg-[#FAFAFA]"
                >
                  <span>Browse Raw Bundles</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#EBEBEB] bg-[#FAFAFA] p-6 sm:p-8 space-y-3 text-[12.5px] text-[#3C3C3C]">
              <h3 className="text-[12px] font-bold tracking-[0.12em] text-[#232323] uppercase">
                Direct Trade Contact
              </h3>
              <p><strong>Trade name:</strong> {SHEER_SITE.footer.contact.tradeName}</p>
              <p><strong>Company number:</strong> {SHEER_SITE.footer.contact.companyNumber}</p>
              <p><strong>Phone:</strong> {SHEER_SITE.footer.contact.phone}</p>
              <p><strong>Email:</strong> {SHEER_SITE.footer.contact.email}</p>
              <p><strong>Address:</strong> {SHEER_SITE.footer.contact.address}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
