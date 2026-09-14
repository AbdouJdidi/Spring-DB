import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Each entry: if any of these keywords appear in the user's message, this
// answer is a candidate. The entry with the most keyword hits wins.
const FAQ = [
  {
    keywords: ["coa", "certificate", "analysis", "lab test", "purity", "verified", "tested"],
    answer:
      "Every compound in the catalog ships with an independent Certificate of Analysis (COA). You can view it on that product's page, or ask us directly on WhatsApp for a specific batch.",
  },
  {
    keywords: ["ship", "shipping", "delivery", "cold chain", "cold-chain", "arrive", "deliver"],
    answer:
      "Orders ship cold-chain to keep compounds stable in transit. Exact delivery times depend on your location — happy to confirm specifics over WhatsApp once your order is in.",
  },
  {
    keywords: ["order", "checkout", "buy", "purchase", "cart", "how do i get"],
    answer:
      "Add what you want to your cart, then go to the cart page and enter your name and WhatsApp number. That sends your order to us and opens a pre-filled WhatsApp message for you to send — we'll call to confirm details. There's no online payment.",
  },
  {
    keywords: ["pay", "payment", "credit card", "paypal", "checkout online"],
    answer:
      "We don't take payment online. After you confirm an order, we reach out by phone to sort out payment and delivery directly.",
  },
  {
    keywords: ["price", "cost", "how much does", "how much is", "expensive"],
    answer:
      "Pricing isn't listed on the site — it's discussed directly once you reach out, and depends on quantity. Add what you're interested in to your cart and confirm your details, or message us on WhatsApp to ask first.",
  },
  {
    keywords: ["safe", "dosage", "dose", "inject", "side effect", "human use", "take it"],
    answer:
      "These compounds are sold strictly for laboratory and research use — I can't advise on dosing, administration, or use in humans or animals. For research protocols, that's a question for qualified research personnel.",
  },
  {
    keywords: ["contact", "whatsapp", "phone", "call", "reach", "talk to someone", "human"],
    answer:
      "You can reach us directly on WhatsApp from the Contact page, or just use this chat and I'll do my best to help.",
  },
  {
    keywords: ["hi", "hello", "hey", "sup"],
    answer:
      "Hi! Ask me about any compound in the catalog, how COAs work, or how ordering works.",
  },
];

function normalize(str) {
  return str.toLowerCase().replace(/[\s-]/g, "");
}

function scoreMatch(message, keywords) {
  return keywords.reduce((score, kw) => (message.includes(kw) ? score + 1 : score), 0);
}

export async function POST(request) {
  const { messages } = await request.json();
  const lastMessage = messages?.[messages.length - 1]?.content?.toLowerCase() || "";
  const normalizedMessage = normalize(lastMessage);

  // 1. Check if a specific product is mentioned — answer from real DB data
  const products = await prisma.product.findMany();
  const mentioned = products.find((p) =>
    normalizedMessage.includes(normalize(p.name))
  );

  if (mentioned) {
    return NextResponse.json({
      reply: `${mentioned.name} (${mentioned.category}): ${mentioned.description} You can find it in the catalog for full details and to add it to your cart — pricing is discussed once you reach out.`,
    });
  }

  // 2. Otherwise, match against the FAQ keyword bank
  let best = null;
  let bestScore = 0;
  for (const entry of FAQ) {
    const score = scoreMatch(lastMessage, entry.keywords);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best) {
    return NextResponse.json({ reply: best.answer });
  }

  // 3. Fallback
  return NextResponse.json({
    reply:
      "I'm not sure about that one — try asking about a specific compound, COAs, shipping, or how ordering works. For anything else, reach out on WhatsApp from the Contact page.",
  });
}