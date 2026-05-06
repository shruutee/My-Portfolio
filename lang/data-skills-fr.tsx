/**
 * Contient toutes les informations relatives aux competences.
 */

import gitImg from "../public/img/skills/git.svg";
import cppImg from "../public/img/skills/cpp.svg";
import javaImg from "../public/img/skills/java.svg";
import cImg from "../public/img/skills/c.svg";
import reactImg from "../public/img/skills/react.svg";
import nodeImg from "../public/img/skills/node.svg";
import typescriptImg from "../public/img/skills/typescript.svg";

const skills = [
  {
    id: 1,
    title: "Programming Languages",
    subSkills: [
      {
        name: "Java",
        image: javaImg,
      },
      {
        name: "JavaScript",
        image: typescriptImg,
      },
      {
        name: "Problem Solving",
        image: cppImg,
      },
    ],
  },
  {
    id: 2,
    title: "Frontend Development",
    subSkills: [
      {
        name: "HTML5",
        image: cImg,
      },
      {
        name: "CSS3",
        image: cImg,
      },
      {
        name: "Tailwind CSS",
        image: reactImg,
      },
    ],
  },
  {
    id: 5,
    title: "Backend & Database",
    subSkills: [
      {
        name: "Node.js Basics",
        image: nodeImg,
      },
      {
        name: "JDBC",
        image: javaImg,
      },
      {
        name: "SQL",
        image: cImg,
      },
    ],
  },
  {
    id: 4,
    title: "Development Tools",
    subSkills: [
      {
        name: "VS Code",
        image: gitImg,
      },
      {
        name: "Git",
        image: gitImg,
      },
      {
        name: "GitHub",
        image: gitImg,
      },
    ],
  },
  {
    id: 3,
    title: "Frameworks & Libraries",
    subSkills: [
      {
        name: "React.js",
        image: reactImg,
      },
      {
        name: "Three.js",
        image: reactImg,
      },
      {
        name: "React Three Fiber",
        image: reactImg,
      },
    ],
  },
  {
    id: 6,
    title: "Learning & Other",
    subSkills: [
      {
        name: "DSA",
        image: cppImg,
      },
      {
        name: "REST APIs Basics",
        image: nodeImg,
      },
      {
        name: "3D Models",
        image: reactImg,
      },
    ],
  },
];

export default skills;
