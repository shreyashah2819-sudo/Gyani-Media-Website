import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const message = encodeURIComponent(
    "Hi Gyani Media! I'd like to know more about your services.",
  );
  return (
    <a
      href={`https://wa.me/919106572458?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Gyani Media on WhatsApp"
      className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl shadow-black/40 flex items-center gap-2 group hover:scale-105 transition-transform min-h-11"
    >
      <MessageCircle className="size-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[160px] transition-[max-width] duration-500 font-bold text-sm whitespace-nowrap">
        Let's Talk
      </span>
    </a>
  );
}