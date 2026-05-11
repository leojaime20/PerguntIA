import type { EntityRecord, InterviewPayload } from '../types/interview';
import { uid } from '../types/interview';

type StepEntitiesProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

function entityTemplate(): EntityRecord {
  return {
    id: uid(),
    name: '',
    fieldsNotes: '',
    relationshipsNotes: '',
  };
}

export function StepEntities({ data, onChange }: StepEntitiesProps) {
  const updateAt = (id: string, patch: Partial<EntityRecord>) =>
    onChange({
      ...data,
      entities: data.entities.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });

  const remove = (id: string) => onChange({ ...data, entities: data.entities.filter((e) => e.id !== id) });

  const add = () => onChange({ ...data, entities: [...data.entities, entityTemplate()] });

  return (
    <div className="stack stack_loose">
      <p className="lede">Registros centrais e campos obrigatórios. Não é preciso ser um modelo perfeito; capture o óbvio primeiro.</p>
      {data.entities.length === 0 ? <p className="empty">Nenhuma entidade listada.</p> : null}
      <ul className="card-list" aria-label="Lista de entidades">
        {data.entities.map((e, index) => (
          <li key={e.id} className="card">
            <div className="card__head">
              <h2 className="card__title">Entidade {index + 1}</h2>
              <button type="button" className="button button_ghost button_small" onClick={() => remove(e.id)}>
                Remover
              </button>
            </div>
            <label className="field">
              <span className="field__label">Nome conceitual</span>
              <input
                type="text"
                className="field__control"
                value={e.name}
                onChange={(ev) => updateAt(e.id, { name: ev.target.value })}
                placeholder="Ex.: Pedido, Veículo, Contrato..."
              />
            </label>
            <label className="field">
              <span className="field__label">Campos, tipos e obrigatoriedades</span>
              <textarea
                className="field__control field__control_grow mono"
                value={e.fieldsNotes}
                onChange={(ev) => updateAt(e.id, { fieldsNotes: ev.target.value })}
                placeholder={'- código (único)\n- status (draft|ativo)\n- datas...'}
                rows={5}
              />
            </label>
            <label className="field">
              <span className="field__label">Relacionamentos</span>
              <textarea
                className="field__control field__control_grow"
                value={e.relationshipsNotes}
                onChange={(ev) => updateAt(e.id, { relationshipsNotes: ev.target.value })}
                placeholder="Ex.: vários Pedidos pertencem a um Cliente"
                rows={2}
              />
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="button button_secondary" onClick={add}>
        Adicionar entidade
      </button>
    </div>
  );
}
