import { Link } from "react-router-dom";

const projects = [
  {
    title: "Mission Simulator",
    description: "Real-time orbital simulation with Python, Go, and Arduino-based telemetry.",
    link: "/projects/mission-sim",
    image: "/mission-sim cover.png",
  },
  {
    title: "MAESTRO: Mars Rotorcraft Planner",
    description: "NASA Ames tool for intelligent Mars terrain analysis and path planning.",
    link: "/projects/MAESTRO",
    image: "/MAESTRO cover.png",
  },
  {
    title: "Jupiter Velocity Fields",
    description:
      "Comparing Hubble and James Webb observations to map winds in Jupiter’s Oval BA vortex.",
    link: "/projects/jupiter-velocity-fields",
    image: "/jupiter-velocity-fields-cover.jpeg",
  },
  {
    title: "Regenerative Rocket Engine",
    description: "CAD + thermal-fluid simulations of a regen-cooled rocket engine.",
    link: "/projects/rocket-engine",
    image: "/rocketbackground.jpg",
  },
];

export default function Projects({ embedded = false }) {
  const Heading = embedded ? "h2" : "h1";
  return (
    <section id="projects" className="paper">
      <Heading>Projects</Heading>
      {projects.map(({ title, description, link, image }) => (
        <Link key={link} to={link} className="project">
          <div>
            <h3>{title} <span aria-hidden="true">↗</span></h3>
            <p>{description}</p>
          </div>
          <figure className="media-frame"><img src={image} alt={title} loading="lazy" /></figure>
        </Link>
      ))}
    </section>
  );
}
