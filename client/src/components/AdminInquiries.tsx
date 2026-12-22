import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { api } from "@shared/routes";
import { getInquiryDetails } from "@shared/inquiry";
import type { Inquiry } from "@shared/schema";

/** Admin "Inquiries" tab (owner only): every inquiry with all its answers, newest first. */
export function AdminInquiries() {
  const { data, isLoading, isError } = useQuery<Inquiry[]>({ queryKey: [api.inquiries.list.path] });

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  const inquiries = [...(data ?? [])].sort((a, b) => b.id - a.id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black font-display uppercase text-white">Inquiries</h2>
        <p className="text-sm text-zinc-400 mt-1">
          {isError ? "Inquiries could not be loaded. Please reload the page." : `${inquiries.length} total, newest first.`}
        </p>
      </div>

      <ul className="space-y-4">
        {inquiries.map((inquiry) => (
          <li key={inquiry.id} className="border border-zinc-700/50 rounded-xl p-5 bg-zinc-800/30" data-testid={`inquiry-${inquiry.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-bold text-white break-words min-w-0">{inquiry.name}</h3>
              {inquiry.createdAt && (
                <p className="text-xs text-zinc-400">Received {new Date(inquiry.createdAt).toLocaleString("en-US")}</p>
              )}
            </div>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {getInquiryDetails(inquiry).map(({ label, value }) => (
                <div key={label} className="min-w-0 last:sm:col-span-2 last:lg:col-span-3">
                  <dt className="text-xs text-zinc-400">{label}</dt>
                  <dd className="mt-0.5 text-sm text-white whitespace-pre-wrap [overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
