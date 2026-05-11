import type { InterviewPayload } from '../types/interview';

type StepRulesProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

export function StepRules({ data, onChange }: StepRulesProps) {
  return (
    <div className="stack">
      <p className="lede">
        Escreva regras testáveis, preferencialmente numeradas. Misture obrigações (“deve”), proibições (“não pode”) e
        exceções.
      </p>
      <label className="field">
        <span className="field__label">Lista de regras</span>
        <textarea
          className="field__control field__control_grow mono"
          value={data.businessRules}
          onChange={(e) => onChange({ ...data, businessRules: e.target.value })}
          placeholder={
            '1. Um usuário só vê registros da sua filial.\n2. Ao fechar dia, impedir inclusão manual retroativa.\n3 ...'
          }
          rows={12}
        />
        <small className="field__hint">Essas linhas são a espinha do prompt técnico: evite jargões vazios.</small>
      </label>
    </div>
  );
}
