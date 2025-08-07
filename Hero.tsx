export default function Hero() {
  return (
    <section className="relative h-screen bg-black text-white flex flex-col items-center justify-center text-center px-4">
      <div className="absolute inset-0 bg-cover bg-center opacity-20 bg-[url('/images/hero-bg.jpg')]" />
      <div className="relative z-10">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-4">Elite Tactical Operations</h2>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto">When conventional forces cannot operate, Ghost Task Force delivers.</p>
      </div>
    </section>
  );
}