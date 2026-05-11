type ProgressProps = {
  currentStep: number;
  totalSteps: number;
};

export function Progress({ currentStep, totalSteps }: ProgressProps) {
  const valueNow = Math.min(currentStep + 1, totalSteps);
  const pct = Math.round((valueNow / totalSteps) * 100);

  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuenow={valueNow}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-valuetext={`Passo ${valueNow} de ${totalSteps}`}
    >
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <p className="progress__caption">
        Passo {valueNow} de {totalSteps}
      </p>
    </div>
  );
}
