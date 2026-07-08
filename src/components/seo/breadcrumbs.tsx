import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "./json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  const allItems = [{ label: "Home", href: "/" }, ...items];
  const jsonLdItems = allItems.map((item) => ({
    name: item.label,
    url: `${SITE_URL}${item.href ?? ""}`,
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(jsonLdItems)} />
      <nav className={`flex items-center gap-1 text-sm ${className}`} aria-label="Breadcrumb">
        {allItems.map((item, index) => (
          <div key={index} className="flex items-center gap-1">
            {index > 0 && <ChevronRight size={14} className="text-gray-300" />}
            {index === 0 && <Home size={14} />}
            {item.href && index < allItems.length - 1 ? (
              <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-white/90">{item.label}</span>
            )}
          </div>
        ))}
      </nav>
    </>
  );
}
