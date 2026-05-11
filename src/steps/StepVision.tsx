import type { InterviewPayload } from '../types/interview';

type StepVisionProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

export function StepVision({ data, onChange }: StepVisionProps) {
  const v = data.vision;

  return (
    <div className="stack">
      <label className="field">
        <span className="field__label">Nome do projeto / produto</span>
        <input
          type="text"
          className="field__control"
          value={v.projectName}
          onChange={(e) => onChange({ ...data, vision: { ...v, projectName: e.target.value } })}
          placeholder="Ex.: Gestão de frotas da ACME"
        />
      </label>
      <label className="field">
        <span className="field__label">Problema a resolver</span>
        <textarea
          className="field__control field__control_grow"
          value={v.problem}
          onChange={(e) => onChange({ ...data, vision: { ...v, problem: e.target.value } })}
          placeholder="O que incomoda hoje? Quanto custa (tempo/risco)?"
          rows={4}
        />
        <small className="field__hint">Foque na dor observável antes de já sugerir a solução.</small>
      </label>
      <label className="field">
        <span className="field__label">Objetivo do MVP</span>
        <textarea
          className="field__control field__control_grow"
          value={v.mvpObjective}
          onChange={(e) => onChange({ ...data, vision: { ...v, mvpObjective: e.target.value } })}
          placeholder="O que deve funcionar primeiro para gerar valor ou aprendizado?"
          rows={3}
        />
      </label>
      <label className="field">
        <span className="field__label">Público-alvo / usuários</span>
        <textarea
          className="field__control field__control_grow"
          value={v.targetAudience}
          onChange={(e) => onChange({ ...data, vision: { ...v, targetAudience: e.target.value } })}
          placeholder="Perfis principais e contextos de uso (escritório, campo, celular)."
          rows={3}
        />
      </label>
    </div>
  );
}
