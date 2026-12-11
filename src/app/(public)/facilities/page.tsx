import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/motion";
import { HyperspectralCubeDomainVisual } from "@/components/homepage/domain-visuals";
import {
  FacilitiesClient,
  type EquipmentItem,
} from "@/components/facilities/facilities-client";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Laboratory facilities, imaging systems, spectroscopy instruments, and GPU computing workstations at SPECTRAL Lab.",
};

const EQUIPMENT: EquipmentItem[] = [
  {
    id: "specim-iq",
    name: "SPECIM IQ Hyperspectral Imaging Camera",
    category: "Hyperspectral Imaging Systems",
    imageUrl: "/images/facilities/specim-iq.jpg",
    description:
      "A portable hyperspectral imaging system for acquiring SPECTRAL Lab information across multiple wavelength bands, supporting research in material characterization, agricultural analysis, and SPECTRAL Lab imaging.",
    applications: [
      "Hyperspectral Imaging & SPECTRAL Lab Analysis",
      "Agricultural Monitoring",
      "Material Characterization",
    ],
    details:
      "Portable handheld hyperspectral imaging system used to capture spatial-SPECTRAL Lab data cubes for plant phenotyping, agricultural quality assessment, and SPECTRAL Lab reconstruction research.",
  },
  {
    id: "uav-multispectral",
    name: "Drone-mounted Multispectral Imaging System",
    category: "Multispectral Imaging Systems",
    imageUrl: "/images/facilities/uav-multispectral.jpg",
    description:
      "An aerial imaging platform for collecting multispectral data to support agricultural monitoring, vegetation analysis, remote sensing, and precision agriculture research.",
    applications: [
      "Agricultural Monitoring",
      "Precision Agriculture",
      "Aerial Remote Sensing",
    ],
    details:
      "Autonomous UAV platform equipped with a downward-facing multispectral imaging payload for systematic crop surveying and vegetation condition mapping.",
  },
  {
    id: "spectrophotometer",
    name: "Spectrophotometer",
    category: "Spectroscopic Instruments",
    imageUrl: "/images/facilities/spectrophotometer.jpg",
    description:
      "An analytical instrument for measuring optical properties and SPECTRAL Lab responses of samples, supporting spectroscopic characterization and scientific investigations.",
    applications: [
      "Spectroscopic Feature Selection",
      "Optical Characterization",
      "Reference Calibration",
    ],
    details:
      "Laboratory analytical instrument used for measuring optical reflectance, transmittance, and absorbance spectra across controlled sample preparations.",
  },
  {
    id: "digital-brix-meter",
    name: "Digital Brix Meter",
    category: "Measurement Instruments",
    imageUrl: "/images/facilities/brix-meter.jpg",
    description:
      "A measurement instrument for estimating soluble solids concentration in liquid samples, supporting fruit quality assessment and agricultural food research.",
    applications: [
      "Fruit Quality Assessment",
      "Agricultural Food Research",
      "Ground-Truth Validation",
    ],
    details:
      "Digital refractometer used to obtain ground-truth soluble solids (°Brix) measurements for non-destructive fruit quality and spectroscopic correlation studies.",
  },
  {
    id: "gpu-workstation",
    name: "GPU Workstation",
    category: "Computational Infrastructure",
    imageUrl: "/images/facilities/gpu-workstation.jpg",
    description:
      "High-performance computational infrastructure supporting deep learning, hyperspectral image processing, neural network training, scientific visualization, and large-scale data analysis.",
    applications: [
      "Deep Learning & Image Reconstruction",
      "Explainable Artificial Intelligence",
      "Scientific Computing & Visualization",
    ],
    details:
      "Dedicated GPU-accelerated workstation supporting neural network training, hyperspectral data cube processing, and explainable AI model evaluation.",
  },
];

const RESEARCH_APPLICATIONS = [
  "Hyperspectral Imaging and SPECTRAL Lab Analysis",
  "Agricultural Monitoring",
  "Fruit Quality Assessment",
  "Spectroscopic Feature Selection",
  "Deep Learning and Image Reconstruction",
  "Explainable Artificial Intelligence",
  "Scientific Computing and Visualization",
];

export default function FacilitiesPage() {
  return (
    <div>
      {/* 1. Immersive Hero Section */}
      <section className="border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-xl border border-slate-800 bg-[#0B1220] px-6 py-12 text-white sm:px-10 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                SPECTRAL Lab · Infrastructure
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Research Facilities &amp; Infrastructure
              </h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-sky-100/90 sm:text-lg">
                Advanced Scientific Instrumentation and Computational Resources for Intelligent Research.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#060d1a] shadow-lg">
                <div className="aspect-[16/10] w-full">
                  <HyperspectralCubeDomainVisual />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics, Category Filters & Equipment Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <FacilitiesClient equipment={EQUIPMENT} />
      </section>

      {/* 3. Supported Research Applications */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Capabilities
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Supported Research Applications
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {RESEARCH_APPLICATIONS.map((app, idx) => (
                <div
                  key={app}
                  className="rounded-lg border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {app}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
