import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getSheerPage, SHEER_PAGES } from "@/data/sheerhair/pages";

export function generateStaticParams() {
  return [
    { slug: "contact-information" },
    { slug: "shipping-policy" },
    { slug: "refund-policy" },
    { slug: "privacy-policy" },
  ];
}

export default async function SheerPolicyPage({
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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="border border-[#EBEBEB] bg-[#FAFAFA] p-4">
              <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#868686] uppercase">
                LET US HELP YOU
              </p>
              <ul className="mt-3 space-y-1.5">
                {SHEER_PAGES.map((p) => {
                  const active = p.slug === slug;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={p.route}
                        className={`block border px-3 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition ${
                          active
                            ? "border-[#232323] bg-[#232323] text-white"
                            : "border-transparent bg-white text-[#3C3C3C] hover:border-[#EBEBEB]"
                        }`}
                      >
                        {p.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          <article className="lg:col-span-9 border border-[#EBEBEB] bg-white p-6 sm:p-8">
            <div className="max-w-3xl whitespace-pre-line text-[13px] leading-relaxed text-[#3C3C3C]">
              {pageData.body}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
