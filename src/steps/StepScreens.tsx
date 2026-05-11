import type { InterviewPayload } from '../types/interview';

type StepScreensProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

export function StepScreens({ data, onChange }: StepScreensProps) {
  return (
    <div className="stack">
      <p className="lede">
        Inventário mínimo: telas/rotas públicas versus autenticadas, jobs assíncronos, integrações entrantes ou
        saídas.
      </p>
      <label className="field">
        <span className="field__label">Telas principais ou endpoints</span>
        <textarea
          className="field__control field__control_grow mono"
          value={data.screensAndApis}
          onChange={(e) => onChange({ ...data, screensAndApis: e.target.value })}
          placeholder={
            '- Dashboard: KPIs solicitados pelo gestor...\n- API REST consumida pelo app legado em ...\n- Webhook quando ...'
          }
          rows={12}
        />
      </label>
    </div>
  );
}
