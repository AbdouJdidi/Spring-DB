import { MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";
const WHATSAPP_NUMBER = "216";

export const metadata = {
  title: "Contact — Myogen",
  description: "Get in touch with Myogen about our research catalog.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-14 pb-24">
      <h1
        className="text-3xl font-semibold text-slate-900"
        style={{ fontFamily: DISPLAY_FONT }}
      >
        Get in touch
      </h1>
      <p className="mt-2 text-slate-600">
        Questions about a compound, a Certificate of Analysis, or bulk
        pricing — reach out below.
      </p>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="mt-8 flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 hover:bg-blue-50 transition-colors"
      >
        <span className="w-11 h-11 rounded-full bg-white border border-blue-200 flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5 text-blue-600" />
        </span>
        <span>
          <span className="block font-medium text-slate-900">
            Chat with us on WhatsApp
          </span>
          <span className="block text-sm text-slate-500">
            Fastest way to reach us — tap to open a chat
          </span>
        </span>
      </a>

      <div className="mt-10">
        <p className="text-sm font-medium text-slate-900 mb-4">
          Or send a message
        </p>
        <ContactForm />
      </div>
    </div>
  );
}