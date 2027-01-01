export function Portrait() {
  return (
    <div className="portrait pointer-events-none select-none" aria-hidden>
      <div className="sticky top-0 flex h-svh w-full items-center justify-center pr-24 lg:pr-64">
        <div className="relative flex items-center justify-center">
          {/* Soft ambient emerald glow behind the watermark mark */}
          <div className="absolute size-[380px] rounded-full bg-[radial-gradient(circle,rgba(234, 179, 75,0.12)_0%,transparent_72%)] blur-2xl" />
          <img
            src="/images/ozyne-logo-mark.png"
            alt=""
            draggable={false}
            className="w-[320px] xl:w-[400px] h-auto object-contain opacity-[0.16] drop-shadow-[0_0_40px_rgba(234, 179, 75,0.18)]"
          />
        </div>
      </div>
    </div>
  );
}
