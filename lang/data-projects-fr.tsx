/**
 * Contient toutes les informations relatives aux projets.
 */

import wallpaperGeneratorImg from "../public/img/projects/WallpaperGenerator.png";
import neuralNetworkFromScratchImg from "../public/img/projects/NeuralNetwork.png";
import rayTracingImg from "../public/img/projects/RayTracing.png";

const projects = [
  {
    id: 1,
    title: "JobSim AI",
    description:
      "AI-based interview and job simulation platform built to simulate real interview environments, help users practice problem-solving and communication, and support realistic job preparation through AI-driven responses.",
    image_path: wallpaperGeneratorImg,
    link: "#",
    color: "#c2410c",
  },
  {
    id: 2,
    title: "3D Interactive Portfolio",
    description:
      "Modern developer portfolio with 3D elements, smooth animations, responsive UI, and a premium personal-brand experience focused on performance and user experience.",
    image_path: neuralNetworkFromScratchImg,
    link: "#",
    color: "#0f766e",
  },
  {
    id: 3,
    title: "Java-Based Applications",
    description:
      "Core programming and problem-solving projects built in Java from 2024 to 2025, strengthening OOP concepts, logic building, clean code, and efficient solutions.",
    image_path: rayTracingImg,
    link: "#",
    color: "#6d28d9",
  },
  {
    id: 4,
    title: "Frontend Projects",
    description:
      "Responsive web development projects from 2025 using HTML, CSS, and JavaScript with a focus on modern UI design, user experience, real-world layouts, and design techniques.",
    image_path: wallpaperGeneratorImg,
    link: "#",
    color: "#2563eb",
  },
];

export default projects;
