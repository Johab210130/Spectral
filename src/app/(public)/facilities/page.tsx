import type { Metadata } from "next";
import { Cpu, Camera, Microscope, Radio, Layers, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Laboratory facilities, imaging systems, spectroscopy instruments, and GPU computing workstations at SPECTRA Lab.",
};

const FACILITIES = [
  {
    title: "Hyperspectral Imaging Cameras",
    category: "Spectral Acquisition",
    description:
      "[PLACEHOLDER] VNIR/SWIR hyperspectral imaging systems for capturing spatial-spectral data cubes across visible and near-infrared wavelengths.",
    icon: Camera,
  },
  {
    title: "Spectroradiometers",
    category: "Optical Spectroscopy",
    description:
      "[PLACEHOLDER] High-resolution point spectroradiometers for field and laboratory reflectance calibration and ground-truth spectral measurements.",
    icon: Radio,
  },
  {
    title: "Near-Infrared (NIR) Spectroscopy Systems",
    category: "Chemical & Material Sensing",
    description:
      "[PLACEHOLDER] Non-destructive NIR spectroscopic analysis setups for agricultural, food quality, and biological sample characterization.",
    icon: Microscope,
  },
  {
    title: "Multispectral & RGB Imaging Systems",
    category: "Multimodal Vision",
    description:
      "[PLACEHOLDER] Synchronized multispectral and high-resolution RGB camera rigs for multimodal computer vision and UAV/field phenotyping.",
    icon: Layers,
  },
  {
    title: "GPU Computing Workstations",
    category: "AI & Scientific Computing",
    description:
      "[PLACEHOLDER] Dedicated multi-GPU workstations and compute nodes for training deep learning, hyperspectral reconstruction, and explainable AI models.",
    icon: Cpu,
  },
  {
    title: "Sample Preparation & Calibration Lab",
    category: "Experimental Setup",
    description:
      "[PLACEHOLDER] Controlled illumination chambers, white/dark reference targets, and sample preparation instruments for reproducible experiments.",
    icon: FlaskConical,
  },
];

export default function FacilitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <Badge variant="sky">Infrastructure</Badge>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Laboratory Facilities & Equipment
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
          Imaging hardware, spectroscopy instruments, and high-performance computing resources supporting research at SPECTRA Lab. (Specific model inventories will be updated by the lab administrator.)
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FACILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className="group transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/60 hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline">{item.category}</Badge>
                </div>
                <CardTitle className="mt-4 text-lg group-hover:text-sky-700 dark:group-hover:text-sky-400">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
