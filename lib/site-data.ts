export type Service = {
  title: string
  description: string
  body: string
  image: string
  slug: string
  tag: string
}

export const siteImages = {
  hero:
    "https://images.pexels.com/photos/18369835/pexels-photo-18369835.jpeg?auto=compress&cs=tinysrgb&w=1600",
  aboutFacility:
    "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1600",
  process:
    "https://images.pexels.com/photos/36184230/pexels-photo-36184230.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ctaBackground:
    "https://images.pexels.com/photos/30589158/pexels-photo-30589158.jpeg?auto=compress&cs=tinysrgb&w=1600",
} as const

export const company = {
  name: "ATC Advanced Technology Coatings Ltd.",
  shortName: "ATC Coating",
  phoneDisplay: "613-523-4170",
  phoneHref: "tel:6135234170",
  faxDisplay: "613-526-1921",
  faxHref: "fax:6135261921",
  email: "info@atccoating.ca",
  emailHref: "mailto:info@atccoating.ca",
  addressLines: ["P.O. Box 9301, Station T", "Ottawa, Ontario K1G 3V1"],
  founded: "February 2002",
  coverage: "Commercial and institutional projects across Ontario",
}

export const services: Service[] = [
  {
    title: "Interior & Exterior Paint Coatings",
    description:
      "High-quality paint systems for commercial and institutional buildings — walls, ceilings, trims, and facades.",
    body:
      "ATC applies interior and exterior paint coatings for a wide range of commercial and institutional clients across Ontario. We work with leading manufacturers to source the right product for every substrate and environment, ensuring lasting adhesion, colour consistency, and extended warranties on all work.",
    image:
      "https://images.pexels.com/photos/18369835/pexels-photo-18369835.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "paint-coatings",
    tag: "Commercial Painting",
  },
  {
    title: "Staining, Lacquering & Varnishing",
    description:
      "Wood finishing treatments that protect and enhance doors, floors, millwork, and cabinetry.",
    body:
      "Our wood finishing services cover staining, lacquering, and varnishing for all interior millwork applications. Whether it's custom cabinetry, hardwood floors, or architectural doors, ATC delivers a smooth, durable finish that highlights the natural beauty of the wood.",
    image:
      "https://images.pexels.com/photos/3186683/pexels-photo-3186683.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "staining-lacquering",
    tag: "Wood Finishing",
  },
  {
    title: "Epoxy Coatings",
    description:
      "Industrial-grade epoxy floor and wall systems for warehouses, garages, labs, and commercial spaces.",
    body:
      "Epoxy coatings provide one of the most durable surface finishes available. ATC installs industrial-grade epoxy systems for floors and walls in warehouses, parking garages, laboratories, food processing facilities, and commercial spaces requiring chemical resistance and easy maintenance.",
    image:
      "https://images.pexels.com/photos/4483609/pexels-photo-4483609.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "epoxy-coatings",
    tag: "Industrial Grade",
  },
  {
    title: "Wallcoverings",
    description:
      "Professional installation of premium wallpapers and fabric-backed wallcoverings for high-end interiors.",
    body:
      "ATC provides professional wallcovering installation services for commercial and institutional environments. We work with fabric-backed vinyl, woven textiles, natural fibre, and specialty decorative papers — installed with precision and clean, seamless results.",
    image:
      "https://images.pexels.com/photos/7533849/pexels-photo-7533849.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "wallcoverings",
    tag: "Premium Interiors",
  },
  {
    title: "Plaster & Drywall Repairs",
    description:
      "Surface restoration and patching to achieve a flawless substrate before any final coat is applied.",
    body:
      "A lasting finish starts with a perfect substrate. ATC performs plaster and drywall repairs — from hairline cracks to full section replacements — ensuring surfaces are smooth, level, and ready for paint or wallcovering before any coating is applied.",
    image:
      "https://images.pexels.com/photos/4981812/pexels-photo-4981812.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "plaster-drywall",
    tag: "Surface Restoration",
  },
  {
    title: "Decorative & Faux Finishes",
    description:
      "Venetian plaster, marbling, textures, and specialty effects that elevate any interior space.",
    body:
      "Our decorative finish specialists create stunning feature walls and architectural elements using Venetian plaster, marbling, colour-washing, rag rolling, and custom textured effects. These techniques transform ordinary surfaces into distinctive design statements.",
    image:
      "https://images.pexels.com/photos/30484431/pexels-photo-30484431.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "decorative-finishes",
    tag: "Specialty Finishes",
  },
  {
    title: "Concrete Sealing",
    description:
      "Protective sealers for concrete floors, parkades, and exterior slabs to resist wear and moisture.",
    body:
      "Concrete sealers protect floors, driveways, parkades, and exterior slabs from moisture infiltration, staining, freeze-thaw damage, and surface wear. ATC applies penetrating and film-forming sealers appropriate to each application and traffic level.",
    image:
      "https://images.pexels.com/photos/4483609/pexels-photo-4483609.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "concrete-sealing",
    tag: "Protective Coatings",
  },
  {
    title: "Acrylic Stucco Coatings",
    description:
      "Durable exterior acrylic stucco systems that provide a weather-resistant and attractive finish.",
    body:
      "Acrylic stucco provides an attractive, flexible, and weather-resistant exterior finish for commercial and institutional buildings. ATC applies multi-coat stucco systems including scratch coats, brown coats, and textured acrylic finish coats to manufacturer specifications.",
    image:
      "https://images.pexels.com/photos/30284855/pexels-photo-30284855.jpeg?auto=compress&cs=tinysrgb&w=1200",
    slug: "stucco-coatings",
    tag: "Exterior Systems",
  },
]
