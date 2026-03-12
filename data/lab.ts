export interface LabItem {
  id: string;
  title: string;
  type: string;
  image: string;
}

export const labItems: LabItem[] = [
  {
    id: "exp-01",
    title: "Fluid Simulation",
    type: "WebGL",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2940&auto=format&fit=crop"
  },
  {
    id: "exp-02",
    title: "Kinetic Typography",
    type: "CSS Animation",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  {
    id: "exp-03",
    title: "Distortion Shader",
    type: "GLSL",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2600&auto=format&fit=crop"
  },
  {
    id: "exp-04",
    title: "Magnetic Grid",
    type: "Framer Motion",
    image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: "exp-05",
    title: "Generative Posters",
    type: "Canvas API",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2800&auto=format&fit=crop"
  },
  {
    id: "exp-06",
    title: "Hover States Vol.1",
    type: "Interaction",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop"
  }
];
