function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center rounded-3xl bg-slate-900/80 p-10 shadow-glow">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
        <p className="text-slate-300">Generating LLM responses...</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
