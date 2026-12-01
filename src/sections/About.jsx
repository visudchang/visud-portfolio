export default function About() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center gap-12">
        
        {/* Text — moved first */}
        <div className="space-y-6 text-left w-full transform -translate-y-10">
          <h1 className="text-4xl font-bold text-blue-300">About Me</h1>
          <p className="text-lg text-zinc-300 leading-relaxed">
            Originally from Long Beach, CA, I'm currently a student at UC Berkeley pursuing my B.S. in Aerospace Engineering with a minor in Electrical Engineering and Computer Science. 
          </p>
          <p className="text-lg text-zinc-300 leading-relaxed">
            In summer 2025, I had the opportunity to intern at the Mission Design Center at NASA Ames Research Center, where I learned how to think like a mission planner, specifically for rotorcraft operations on Mars. I developed an intelligent path planning tool called MAESTRO to help the operations team make traversal decisions when creating flight plans. Over the summer, I was also inspired to create some passion projects, including my own mission control software and a regeneratively cooled rocket engine simulation, which helped me develop a wide range of skills I can apply to future work. More information can be found in the Projects tab of this website.
          </p>
          <p className="text-lg text-zinc-300 leading-relaxed">
            Last summer, I joined Vast as a Mission Operations intern, helping prepare the Haven-1 space station for crewed flight. I built a ground station pass scheduling system that automated planning and booking to maximize communication time between the station and mission control. Working alongside engineers and operators across spacecraft systems gave me a firsthand look at how teams prepare to sustain human life in space and strengthened my interest in mission operations.
          </p>
          <p className="text-lg text-zinc-300 leading-relaxed">
            At Berkeley’s Space Sciences Laboratory, I’ve been working with Dr. Michael Wong to study Jupiter’s atmospheric dynamics using observations from Hubble and the James Webb Space Telescope. I developed tools to automate comparisons of wind-tracking parameters, refining how we map winds and circulation within Jupiter’s vortices. This work has introduced me to the patience and iteration behind scientific research, from troubleshooting an analysis pipeline to interpreting what the results reveal about another planet.
          </p>
          <p className="text-lg text-zinc-300 leading-relaxed">
           I’m committed to building a career in the aerospace industry, where I can play a direct role in the future of space exploration and human spaceflight. Feel free to reach out!
          </p>
        </div>

        {/* Portrait — now second */}
        <div className="flex-shrink-0">
          <img
            src="/about image.jpg"
            alt="Visud Chang"
            className="w-96 h-132 object-cover object-top shadow-lg border-4 border-blue-400 transform translate-x-6 -translate-y-8"
          />
        </div>
        
      </div>
    </div>
  );
}
