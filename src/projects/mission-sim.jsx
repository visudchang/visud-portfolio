export default function MissionSimulator() {
  return (
    <article className="paper">
      <h1>Mission Simulator</h1>

      {/* Intro + Demo Video side-by-side with balanced height */}
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 items-start">
        {/* Left: Text */}
        <div className="space-y-4 md:row-start-2">
          <p className="mb-4">
            The Mission Simulator is a spacecraft telemetry and mission control system I designed to emulate real-world mission operations. It connects a hardware IMU sensor to a software ground station via TCP/LoRa and provides a live visual interface to monitor and control a virtual satellite.
          </p>
          <p>
            This project demonstrates integration across embedded systems, networking, real-time simulation, and GUI design—mimicking the structure of actual space missions.
          </p>
        </div>

        <h3 className="text-center mb-0! md:col-start-2 md:row-start-1">Demo Video</h3>
        <div className="flex flex-col items-center space-y-4 md:col-start-2 md:row-start-2">
          <div className="media-frame max-w-[720px] overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/lAbYO24wM9Q"
              title="Mission Simulator Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="text-center text-base space-y-1">
            <a
              href="https://github.com/visudchang/mission-sim"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the source code on GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="mission-row">
        <section className="mission-wide">
          <div>
            <h2>Motivation</h2>
            <p>This project bridges embedded hardware, backend logic, and frontend UX into a cohesive flight experience.</p>
          </div>
          <div>
            <ul>
              <li>Designing a real-time command and telemetry loop</li>
              <li>Simulating orbital mechanics and maneuvers</li>
              <li>Building robust ground-software systems with fallback modes</li>
              <li>Learning how real teams operate spacecraft in closed-loop systems</li>
            </ul>
          </div>
        </section>
      </div>

      <div className="mission-row">
        <section>
          <h2>Key Features</h2>
          <ul>
            <li>Live telemetry feed from BNO055 IMU via LoRa or serial</li>
            <li>Orbital maneuver simulation with real-time burn updates</li>
            <li>Live attitude graphs and orbit visualization</li>
            <li>Mission log and burn queue control</li>
            <li>Fallback mode for simulated data if hardware disconnects</li>
            <li>Fully Dockerized frontend, backend, and flight server</li>
          </ul>
        </section>
        <section>
          <h2>System Architecture</h2>
          <ul>
            <li>ESP32 microcontroller with BNO055 IMU</li>
            <li>LoRa (E32-433T20D) for wireless telemetry</li>
            <li>Go-based flight computer for onboard logic</li>
            <li>Python Flask ground station handling physics and state</li>
            <li>React frontend with Tailwind CSS</li>
            <li>SVG-based orbit display and live control interface</li>
          </ul>
        </section>
      </div>

      <div className="mission-row">
        <section>
          <h2>What I Learned</h2>
          <ul>
            <li>Integrating IMUs with microcontrollers</li>
            <li>Streaming telemetry over TCP and LoRa</li>
            <li>Building a responsive, real-time frontend</li>
            <li>Simulating burns and orbit dynamics with Poliastro</li>
            <li>Containerizing multi-component systems</li>
          </ul>
        </section>
        <section>
          <h2>Technologies Used</h2>
          <ul>
            <li><strong>Frontend:</strong> React, Tailwind CSS, Vite</li>
            <li><strong>Backend:</strong> Python (Flask, Poliastro, PySerial), Go</li>
            <li><strong>Hardware:</strong> ESP32, BNO055 IMU, LoRa</li>
            <li><strong>DevOps:</strong> Docker, Docker Compose</li>
          </ul>
        </section>
      </div>

      <div className="mission-row">
        <section className="mission-wide">
          <h2>Future Work</h2>
          <div>
            <ul>
              <li>Add orbital parameter inputs for more complex transfers</li>
              <li>Incorporate burn inaccuracy and error modeling</li>
              <li>Expand to support multi-satellite and interplanetary missions</li>
            </ul>
          </div>
        </section>
      </div>
    </article>
  );
}
