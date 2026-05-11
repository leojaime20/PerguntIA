import type { Flow, InterviewPayload } from '../types/interview';
import { uid } from '../types/interview';

type StepFlowsProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

function flowTemplate(): Flow {
  return {
    id: uid(),
    name: '',
    jobStatement: '',
    trigger: '',
    steps: '',
    exceptions: '',
    outcome: '',
  };
}

export function StepFlows({ data, onChange }: StepFlowsProps) {
  const updateAt = (id: string, patch: Partial<Flow>) =>
    onChange({
      ...data,
      flows: data.flows.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    });

  const remove = (id: string) => onChange({ ...data, flows: data.flows.filter((f) => f.id !== id) });

  const add = () => onChange({ ...data, flows: [...data.flows, flowTemplate()] });

  return (
    <div className="stack stack_loose">
      <p className="lede">
        Para cada cenário importante, descreva o caminho feliz e o que costuma falhar ou escapar ao fluxo esperado.
      </p>
      {data.flows.length === 0 ? <p className="empty">Nenhum fluxo catalogado.</p> : null}
      <ul className="card-list" aria-label="Lista de fluxos">
        {data.flows.map((f, index) => (
          <li key={f.id} className="card">
            <div className="card__head">
              <h2 className="card__title">Fluxo {index + 1}</h2>
              <button type="button" className="button button_ghost button_small" onClick={() => remove(f.id)}>
                Remover
              </button>
            </div>
            <label className="field">
              <span className="field__label">Nome do fluxo</span>
              <input
                type="text"
                className="field__control"
                value={f.name}
                onChange={(e) => updateAt(f.id, { name: e.target.value })}
                placeholder="Ex.: Solicitar reposição"
              />
            </label>
            <label className="field">
              <span className="field__label">Necessidade (JTBD curto)</span>
              <textarea
                className="field__control field__control_grow"
                value={f.jobStatement}
                onChange={(e) => updateAt(f.id, { jobStatement: e.target.value })}
                placeholder="Quando ..., quero ..., para ..."
                rows={2}
              />
            </label>
            <label className="field">
              <span className="field__label">Gatilho</span>
              <input
                type="text"
                className="field__control"
                value={f.trigger}
                onChange={(e) => updateAt(f.id, { trigger: e.target.value })}
                placeholder="O que começa esse fluxo?"
              />
            </label>
            <label className="field">
              <span className="field__label">Passos esperados</span>
              <textarea
                className="field__control field__control_grow mono"
                value={f.steps}
                onChange={(e) => updateAt(f.id, { steps: e.target.value })}
                placeholder={'1.\n2.\n3.'}
                rows={4}
              />
            </label>
            <label className="field">
              <span className="field__label">Exceções e erros comuns</span>
              <textarea
                className="field__control field__control_grow"
                value={f.exceptions}
                onChange={(e) => updateAt(f.id, { exceptions: e.target.value })}
                placeholder="Validações divergentes, integrações falhando..."
                rows={3}
              />
            </label>
            <label className="field">
              <span className="field__label">Resultado / definição de pronto</span>
              <textarea
                className="field__control field__control_grow"
                value={f.outcome}
                onChange={(e) => updateAt(f.id, { outcome: e.target.value })}
                placeholder="Ao final, qual evidência existe de sucesso?"
                rows={2}
              />
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="button button_secondary" onClick={add}>
        Adicionar fluxo
      </button>
    </div>
  );
}
