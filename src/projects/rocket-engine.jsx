export default function RocketEngine() {
  return (
    <article className="paper">
      <h1>
        Regeneratively Cooled Rocket Engine Simulation
      </h1>
      <p>
        This project models a regeneratively cooled rocket engine using SolidWorks and Flow Simulation. It analyzes heat transfer and coolant flow through semicircular channels under extreme thermal loading conditions. The design includes a tangential inlet manifold, symmetric cooling channels, and a custom nozzle contour, with performance goals focused on thermal protection and even coolant distribution.
      </p>

      <div className="w-full">
        <iframe
          src="/rocketengine.pdf"
          title="Regeneratively Cooled Rocket Engine"
          className="w-full h-[600px]"
        />
      </div>
    </article>
  );
}
