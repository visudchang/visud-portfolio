export default function RocketEngine() {
  return (
    <div className="bg-zinc-900 text-white p-6 shadow-lg space-y-4 min-h-screen">
      <h2 className="text-2xl font-bold text-blue-300">
        Regeneratively Cooled Rocket Engine Simulation
      </h2>
      <p>
        This project models a regeneratively cooled rocket engine using SolidWorks and Flow Simulation. It analyzes heat transfer and coolant flow through semicircular channels under extreme thermal loading conditions. The design includes a tangential inlet manifold, symmetric cooling channels, and a custom nozzle contour, with performance goals focused on thermal protection and even coolant distribution.
      </p>

      <div className="w-full">
        <iframe
          src="/rocketengine.pdf"
          title="Regeneratively Cooled Rocket Engine"
          className="w-full h-[600px] rounded-md border border-zinc-700"
        />
      </div>
    </div>
  );
}
