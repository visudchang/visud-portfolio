export default function RocketEngine() {
  return (
    <article className="paper">
      <h1>
        Regeneratively Cooled Rocket Engine Simulation
      </h1>
      <div className="engine-overview">
        <p>
          This project models a regeneratively cooled rocket engine using SolidWorks and Flow Simulation. It analyzes heat transfer and coolant flow through semicircular channels under extreme thermal loading conditions. The design includes a tangential inlet manifold, symmetric cooling channels, and a custom nozzle contour, with performance goals focused on thermal protection and even coolant distribution.
        </p>
        <figure>
          <img src="/rocket-model.jpg" width="940" height="596" alt="SolidWorks model of the combustion chamber and nozzle" />
          <figcaption>Engine model</figcaption>
        </figure>
      </div>

      <section className="engine-results">
        <div>
          <h2>Technical Overview</h2>
          <ul className="list-disc pl-5 space-y-3">
            <li>Designed and modeled a liquid rocket engine with 24 symmetric coolant channels in SolidWorks.</li>
            <li>Ran flow and thermal simulations to optimize coolant distribution and pressure drop.</li>
            <li>Reduced predicted wall temperature by <strong>400K</strong>, improving safety and performance.</li>
            <li>Designed coolant channels to balance flow and pressure, reducing thermal stress on the chamber walls during operation.</li>
            <li><strong>Impact:</strong> Created a validated cooling architecture to support sustainable high-performance liquid engine operation.</li>
          </ul>
        </div>
        <div className="engine-plots">
          <figure>
            <img src="/rocket-flow.jpg" width="646" height="741" alt="Fluid temperature along the coolant channels surrounding the chamber and nozzle" />
            <figcaption>Coolant temperature</figcaption>
          </figure>
          <figure>
            <img src="/rocket-wall.jpg" width="622" height="685" alt="Cross section showing the simulated temperature of the engine wall" />
            <figcaption>Wall temperature</figcaption>
          </figure>
        </div>
      </section>
    </article>
  );
}
