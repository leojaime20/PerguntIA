import { useMemo, useState } from 'react';
import type { InterviewPayload } from '../types/interview';
import { buildPromptMarkdown } from '../lib/buildPromptMarkdown';
import { downloadBlob, serializeInterviewJson } from '../lib/serializeInterview';

type StepExportProps = {
  data: InterviewPayload;
  onChange: (next: InterviewPayload) => void;
};

export function StepExport({ data, onChange }: StepExportProps) {
  const [copyState, setCopyState] = useState<'idle' | 'markdown' | 'json' | 'error'>('idle');
  const markdown = useMemo(() => buildPromptMarkdown(data), [data]);
  const json = useMemo(() => serializeInterviewJson(data), [data]);

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyState('markdown');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
      setTimeout(() => setCopyState('idle'), 2600);
    }
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopyState('json');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
      setTimeout(() => setCopyState('idle'), 2600);
    }
  };

  const fileSlug = data.vision.projectName.trim().replace(/[^\wÀ-ÖØ-öø-ÿ\s-]/gi, '').replace(/\s+/g, '-') || 'entrevista';

  return (
    <div className="stack stack_loose">
      <p className="lede">
        Feche com critérios observáveis (Given/When/Then ou bullets) e o que explicitamente ficará para depois —
        ajuda qualquer modelo a não inventar extras.
      </p>
      <label className="field">
        <span className="field__label">Critérios de aceite somáveis</span>
        <textarea
          className="field__control field__control_grow mono"
          value={data.acceptanceCriteria}
          onChange={(e) => onChange({ ...data, acceptanceCriteria: e.target.value })}
          placeholder={
            '- Dado cliente ativo, quando ... então aparece...\n- Dado SLA &gt; 5s ... notificar usuário...\n ...'
          }
          rows={6}
        />
      </label>
      <label className="field">
        <span className="field__label">Explícito: fora de escopo deste ciclo</span>
        <textarea
          className="field__control field__control_grow mono"
          value={data.outOfScope}
          onChange={(e) => onChange({ ...data, outOfScope: e.target.value })}
          placeholder={`- Relatório X\n- Canal Y\n ...`}
          rows={5}
        />
      </label>

      <div className="export-panel card">
        <h2 className="export-panel__title">Pacote gerado automaticamente</h2>
        <p className="export-panel__text">
          Duas alternativas: Markdown autossuficiente para prompts longos ou JSON estruturado para comandos tipo “gerar o
          sistema usando este arquivo”.
        </p>
        <div className="export-actions">
          <button type="button" className="button button_primary" onClick={copyMarkdown}>
            Copiar Markdown
          </button>
          <button
            type="button"
            className="button button_secondary"
            onClick={() => downloadBlob(`${fileSlug}-perguntia.md`, markdown, 'text/markdown;charset=utf-8')}
          >
            Baixar .md
          </button>
          <button type="button" className="button button_secondary" onClick={copyJson}>
            Copiar JSON
          </button>
          <button
            type="button"
            className="button button_secondary"
            onClick={() => downloadBlob(`${fileSlug}-perguntia.json`, json, 'application/json;charset=utf-8')}
          >
            Baixar .json
          </button>
        </div>
        {copyState === 'markdown' ? <p className="toast toast_ok">Markdown copiado.</p> : null}
        {copyState === 'json' ? <p className="toast toast_ok">JSON copiado.</p> : null}
        {copyState === 'error' ? <p className="toast toast_error">Não foi possível usar a área de transferência aqui.</p> : null}
        <label className="field">
          <span className="field__label field__label_muted">Pré-visualização rápida (Markdown)</span>
          <textarea className="field__control field__control_preview mono" readOnly rows={14} value={markdown} spellCheck={false} />
        </label>
      </div>
    </div>
  );
}
