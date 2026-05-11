import type { Actor, InterviewPayload } from '../types/interview';
import { uid } from '../types/interview';

type StepActorsProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

function actorTemplate(): Actor {
  return {
    id: uid(),
    name: '',
    roleDescription: '',
    permissionsNotes: '',
  };
}

export function StepActors({ data, onChange }: StepActorsProps) {
  const updateAt = (id: string, patch: Partial<Actor>) =>
    onChange({
      ...data,
      actors: data.actors.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    });

  const remove = (id: string) => onChange({ ...data, actors: data.actors.filter((a) => a.id !== id) });

  const add = () => onChange({ ...data, actors: [...data.actors, actorTemplate()] });

  return (
    <div className="stack stack_loose">
      <p className="lede">
        Liste os papéis que interagem com o sistema. Ajuda a definir permissões e prioridade de backlog.
      </p>
      {data.actors.length === 0 ? (
        <p className="empty">Nenhum ator ainda. Comece pela pessoa mais impactada pelo problema.</p>
      ) : null}
      <ul className="card-list" aria-label="Lista de atores">
        {data.actors.map((a, index) => (
          <li key={a.id} className="card">
            <div className="card__head">
              <h2 className="card__title">Ator {index + 1}</h2>
              <button type="button" className="button button_ghost button_small" onClick={() => remove(a.id)}>
                Remover
              </button>
            </div>
            <label className="field">
              <span className="field__label">Nome / cargo</span>
              <input
                type="text"
                className="field__control"
                value={a.name}
                onChange={(e) => updateAt(a.id, { name: e.target.value })}
                placeholder="Ex.: Coordenador de logística"
              />
            </label>
            <label className="field">
              <span className="field__label">Papel na operação</span>
              <textarea
                className="field__control field__control_grow"
                value={a.roleDescription}
                onChange={(e) => updateAt(a.id, { roleDescription: e.target.value })}
                placeholder="Por que esse papel existe? Como mede desempenho?"
                rows={2}
              />
            </label>
            <label className="field">
              <span className="field__label">Permissões e restrições</span>
              <textarea
                className="field__control field__control_grow"
                value={a.permissionsNotes}
                onChange={(e) => updateAt(a.id, { permissionsNotes: e.target.value })}
                placeholder="O que pode criar/editar/visualizar/exportar?"
                rows={2}
              />
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="button button_secondary" onClick={add}>
        Adicionar ator
      </button>
    </div>
  );
}
