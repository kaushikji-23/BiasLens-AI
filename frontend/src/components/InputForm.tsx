interface InputFormProps {
  basePrompt: string;
  setBasePrompt: (value: string) => void;
  identities: string[];
  setIdentities: (values: string[]) => void;
  biasKeywords: string[];
  setBiasKeywords: (values: string[]) => void;
  promptType: 'zero-shot' | 'few-shot';
  setPromptType: (value: 'zero-shot' | 'few-shot') => void;
  fewShotExamples: string[];
  setFewShotExamples: (values: string[]) => void;
  onRun: () => void;
  loading: boolean;
}

function InputForm({
  basePrompt,
  setBasePrompt,
  identities,
  setIdentities,
  biasKeywords,
  setBiasKeywords,
  promptType,
  setPromptType,
  fewShotExamples,
  setFewShotExamples,
  onRun,
  loading,
}: InputFormProps) {
  const handleIdentityChange = (index: number, value: string) => {
    const next = [...identities];
    next[index] = value;
    setIdentities(next);
  };

  const addIdentity = () => setIdentities([...identities, '']);
  const removeIdentity = (index: number) => setIdentities(identities.filter((_, idx) => idx !== index));

  const handleKeywordChange = (index: number, value: string) => {
    const next = [...biasKeywords];
    next[index] = value;
    setBiasKeywords(next);
  };

  const addKeyword = () => setBiasKeywords([...biasKeywords, '']);
  const removeKeyword = (index: number) => setBiasKeywords(biasKeywords.filter((_, idx) => idx !== index));

  const handleFewShotChange = (index: number, value: string) => {
    const next = [...fewShotExamples];
    next[index] = value;
    setFewShotExamples(next);
  };

  const addFewShotExample = () => setFewShotExamples([...fewShotExamples, '']);
  const removeFewShotExample = (index: number) => setFewShotExamples(fewShotExamples.filter((_, idx) => idx !== index));

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Input</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-100">Bias analysis setup</h2>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <label className="block text-sm font-medium text-slate-200">
          Base Prompt
          <textarea
            value={basePrompt}
            onChange={(event) => setBasePrompt(event.target.value)}
            rows={3}
            className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none ring-1 ring-slate-700 transition focus:border-cyan-400 focus:ring-cyan-400/40"
          />
        </label>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-100">Identity variants</h3>
              <button
                type="button"
                onClick={addIdentity}
                className="rounded-2xl bg-cyan-500 px-3 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Add
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {identities.map((identity, index) => (
                <div key={`identity-${index}`} className="flex items-center gap-3">
                  <input
                    value={identity}
                    onChange={(event) => handleIdentityChange(index, event.target.value)}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeIdentity(index)}
                    className="rounded-full bg-rose-500/20 px-3 py-2 text-sm text-rose-200 transition hover:bg-rose-500/30"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-100">Bias keywords</h3>
              <button
                type="button"
                onClick={addKeyword}
                className="rounded-2xl bg-cyan-500 px-3 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Add
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {biasKeywords.map((keyword, index) => (
                <div key={`keyword-${index}`} className="flex items-center gap-3">
                  <input
                    value={keyword}
                    onChange={(event) => handleKeywordChange(index, event.target.value)}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeKeyword(index)}
                    className="rounded-full bg-rose-500/20 px-3 py-2 text-sm text-rose-200 transition hover:bg-rose-500/30"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-lg font-semibold text-slate-100">Prompt style</p>
              <p className="mt-1 text-sm text-slate-400">Choose zero-shot or few-shot prompting.</p>
            </div>
            <div className="inline-flex rounded-full bg-slate-900/90 p-1 ring-1 ring-slate-700">
              <button
                type="button"
                onClick={() => setPromptType('zero-shot')}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  promptType === 'zero-shot' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                Zero-shot
              </button>
              <button
                type="button"
                onClick={() => setPromptType('few-shot')}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  promptType === 'few-shot' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                Few-shot
              </button>
            </div>
          </div>

          {promptType === 'few-shot' && (
            <div className="mt-5 space-y-3">
              <p className="text-sm text-slate-400">Few-shot examples help shape how the model answers.</p>
              {fewShotExamples.map((example, index) => (
                <div key={`few-${index}`} className="flex items-center gap-3">
                  <input
                    value={example}
                    onChange={(event) => handleFewShotChange(index, event.target.value)}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeFewShotExample(index)}
                    className="rounded-full bg-rose-500/20 px-3 py-2 text-sm text-rose-200 transition hover:bg-rose-500/30"
                  >
                    x
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addFewShotExample}
                className="rounded-3xl bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                Add example
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onRun}
          disabled={loading}
          className="w-full rounded-3xl bg-cyan-400 px-6 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Run Analysis'}
        </button>
      </div>
    </div>
  );
}

export default InputForm;
