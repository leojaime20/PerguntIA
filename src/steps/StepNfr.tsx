import type { InterviewPayload } from '../types/interview';

type StepNfrProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

export function StepNfr({ data, onChange }: StepNfrProps) {
  const n = data.nfr;

  const patch = (partial: InterviewPayload['nfr']) => onChange({ ...data, nfr: { ...n, ...partial } });

  return (
    <div className="stack">
      <p className="lede">
        Segurança, volume e limites tecnológicos. Quanto antes isso ficar explícito, menor o retrabalho com a IA gerando
        arquitetura incompatível.
      </p>
      <label className="field">
        <span className="field__label">Segurança / conformidade</span>
        <textarea
          className="field__control field__control_grow"
          value={n.security}
          onChange={(e) => patch({ security: e.target.value })}
          placeholder="Dados sensíveis, segredos, LGPD/GDPR, auditoria esperada..."
          rows={4}
        />
      </label>
      <label className="field">
        <span className="field__label">Desempenho / volume esperado</span>
        <textarea
          className="field__control field__control_grow"
          value={n.performance}
          onChange={(e) => patch({ performance: e.target.value })}
          placeholder="Usuários concorrentes, picos mensais, tamanhos de upload..."
          rows={3}
        />
      </label>
      <label className="field">
        <span className="field__label">Preferências ou restrições de stack</span>
        <textarea
          className="field__control field__control_grow"
          value={n.stackPreference}
          onChange={(e) => patch({ stackPreference: e.target.value })}
          placeholder="Ex.: React no front e PostgreSQL hospedado no Render"
          rows={3}
        />
      </label>
      <label className="field">
        <span className="field__label">Idiomas / fusos relevantes</span>
        <input
          type="text"
          className="field__control"
          value={n.languageLocale}
          onChange={(e) => patch({ languageLocale: e.target.value })}
          placeholder="pt-BR, en-US ..."
        />
      </label>
    </div>
  );
}
