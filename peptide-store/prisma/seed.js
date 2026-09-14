
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const products = [
  {
    slug: "bpc-157",
    images: ["/images/products/bpc-157.jpeg"],
    category: "Research Peptide",
    name: "BPC-157",
    description:
      "A synthetic peptide extensively investigated in preclinical research for mechanisms related to tissue repair, angiogenesis, collagen formation, wound-healing pathways, and cellular recovery.",
    tags: [
      "Tissue repair",
      "Angiogenesis",
      "Collagen formation",
      "Wound healing",
      "Cellular recovery",
    ],
  },
  {
    slug: "tb-500",
    images: ["/images/products/tb-500.jpeg"],
    category: "Research Peptide",
    name: "TB-500",
    description:
      "Associated with research into thymosin beta-4 and its role in cellular migration, angiogenesis, tissue remodelling, wound-repair pathways, and regenerative processes.",
    tags: [
      "Tissue repair",
      "Cellular migration",
      "Angiogenesis",
      "Tissue remodelling",
      "Regeneration",
    ],
  },
  {
    slug: "ghrp-6",
    images: ["/images/products/ghrp-6.jpeg"],
    category: "Research Peptide",
    name: "GHRP-6",
    description:
      "A synthetic growth-hormone-releasing peptide investigated for its interaction with ghrelin/GHRP receptors and growth-hormone signalling, useful for studying endocrine and metabolic pathways.",
    tags: [
      "Growth hormone secretion",
      "Ghrelin signalling",
      "Endocrine regulation",
      "Metabolic research",
    ],
  },
  {
    slug: "retatrutide",
    images: ["/images/products/retatrutide-1.jpg", "/images/products/retatrutide-2.jpeg"],
    category: "Research Peptide",
    name: "Retatrutide",
    description:
      "An investigational triple receptor agonist targeting GIP, GLP-1, and glucagon receptors, generating research interest in body-weight regulation, appetite and energy balance, and glucose metabolism.",
    tags: [
      "Weight regulation",
      "Appetite signalling",
      "Energy metabolism",
      "Glucose homeostasis",
      "Metabolic research",
    ],
  },
  {
    slug: "slu-pp-332",
    images: ["/images/products/slu-pp-32.jpg"],
    category: "Research Compound",
    name: "SLU-PP-332",
    description:
      "A synthetic ERR agonist investigated as an experimental exercise-mimetic compound, with research focused on mitochondrial activity, oxidative metabolism, and fatty-acid utilisation.",
    tags: [
      "Mitochondrial function",
      "Oxidative metabolism",
      "Fatty-acid oxidation",
      "Muscle metabolism",
      "Exercise physiology",
    ],
  },
  {
    slug: "ghk-cu",
    images: ["/images/products/ghk-cu.jpg"],
    category: "Research Peptide",
    name: "GHK-Cu",
    description:
      "A naturally occurring copper-binding tripeptide extensively studied for its involvement in collagen synthesis, fibroblast activity, skin remodelling, and hair-follicle biology.",
    tags: [
      "Collagen production",
      "Skin biology",
      "Tissue remodelling",
      "Skin regeneration",
      "Hair-follicle research",
    ],
  },
  {
    slug: "mots-c",
    images: ["/images/products/mots-c.jpg"],
    category: "Research Peptide",
    name: "MOTS-C",
    description:
      "A mitochondrial-derived peptide investigated for its role in cellular energy regulation, glucose metabolism, insulin signalling, fatty-acid oxidation, and exercise-related metabolic pathways.",
    tags: [
      "Mitochondrial signalling",
      "Glucose metabolism",
      "Insulin sensitivity",
      "Fatty-acid oxidation",
      "Exercise physiology",
    ],
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });