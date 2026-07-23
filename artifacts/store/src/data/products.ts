import omegaTestImg from '../assets/products/kit-box-closed.png';
import omegaTestOpenImg from '../assets/products/kit-box-open.png';
import ketoneImg from '../assets/products/ketone.png';
import omega3Img from '../assets/products/omega3.png';
import focusImg from '../assets/products/focus.png';
import sleepImg from '../assets/products/sleep.png';

export type ProductVariant = {
  id: string;
  title: string;
  price: number;
  sku: string;
  available: boolean;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: ProductVariant[];
  badges?: string[];
  highlights?: string[];
  ingredients?: string[];
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_omega_test",
    handle: "brain-omega-test",
    title: "Brain Omega Test",
    description: "Our flagship clinical-grade RBC blood test. Measures your Brain Omega Index, DHA, EPA, and critical ratios to provide a personalized cognitive optimization protocol.",
    price: 199.00,
    images: [omegaTestImg, omegaTestOpenImg],
    badges: ["Flagship", "Bestseller"],
    highlights: ["Clinical-grade RBC blood test", "Comprehensive brain-fat panel", "Personalized clinical protocol"],
    variants: [
      { id: "var_omega_test_1", title: "Single Test", price: 199.00, sku: "BOT-001", available: true },
      { id: "var_omega_test_2", title: "Subscribe (Every 6 months)", price: 179.00, sku: "BOT-001-SUB", available: true }
    ]
  },
  {
    id: "prod_ketone",
    handle: "brain-ketone",
    title: "Brain Ketone",
    description: "Exogenous ketones formulated to cross the blood-brain barrier rapidly, providing immediate, clean energy for deep work and intense focus.",
    price: 45.00,
    images: [ketoneImg],
    highlights: ["Zero sugar crash", "Supports mental clarity", "Rapid absorption"],
    variants: [
      { id: "var_ketone_1", title: "One-Time Purchase", price: 45.00, sku: "BK-001", available: true },
      { id: "var_ketone_2", title: "Subscribe (Monthly)", price: 38.25, sku: "BK-001-SUB", available: true }
    ]
  },
  {
    id: "prod_omega3",
    handle: "omega-3-softgels",
    title: "Omega-3 DHA/EPA Softgels",
    description: "High-potency, triglyceride-form omega-3 fatty acids sourced from wild-caught anchovies. Specifically calibrated with a high DHA-to-EPA ratio to support brain structure and function.",
    price: 35.00,
    compareAtPrice: 40.00,
    images: [omega3Img],
    badges: ["Protocol"],
    highlights: ["1000mg DHA per serving", "Third-party tested for purity", "No fishy aftertaste"],
    variants: [
      { id: "var_omega3_1", title: "One-Time Purchase", price: 35.00, sku: "OM3-001", available: true }
    ]
  },
  {
    id: "prod_focus",
    handle: "nootropic-focus-blend",
    title: "Nootropic Focus Blend",
    description: "A synergistic blend of L-Theanine, Alpha-GPC, and Lion's Mane mushroom extract to promote a flow state without the jitters associated with high-stimulant alternatives.",
    price: 55.00,
    images: [focusImg],
    variants: [
      { id: "var_focus_1", title: "Standard", price: 55.00, sku: "FOC-001", available: true }
    ]
  },
  {
    id: "prod_sleep",
    handle: "sleep-recovery-complex",
    title: "Sleep & Recovery Complex",
    description: "Magnesium L-Threonate and Apigenin designed to promote deep, restorative sleep and support nightly cognitive recovery processes.",
    price: 49.00,
    images: [sleepImg],
    variants: [
      { id: "var_sleep_1", title: "Standard", price: 49.00, sku: "SLP-001", available: true }
    ]
  }
];

export const getProductByHandle = (handle: string): Product | undefined => {
  return MOCK_PRODUCTS.find(p => p.handle === handle);
};
