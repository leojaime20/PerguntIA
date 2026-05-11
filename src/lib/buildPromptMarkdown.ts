import type { InterviewPayload } from '../types/interview';

function block(title: string, body: string): string {
  const t = title.trim();
  const b = body.trim();
  if (!b) return `## ${t}\n*(não preenchido)*\n`;
  return `## ${t}\n${b}\n`;
}

export function buildPromptMarkdown(data: InterviewPayload): string {
  const v = data.vision;

  let actorsMd = '';
  if (data.actors.length === 0) {
    actorsMd = '*(nenhum ator cadastrado)*\n';
  } else {
    actorsMd =
      data.actors
        .map(
          (a, i) =>
            `### Ator ${i + 1}: ${a.name || '(sem nome)'}\n**Papel:** ${a.roleDescription || '—'}\n**Permissões / restrições:** ${a.permissionsNotes || '—'}\n`,
        )
        .join('\n') + '\n';
  }

  let flowsMd = '';
  if (data.flows.length === 0) {
    flowsMd = '*(nenhum fluxo cadastrado)*\n';
  } else {
    flowsMd =
      data.flows
        .map(
          (f, i) =>
            `### Fluxo ${i + 1}: ${f.name || '(sem nome)'}\n**JTBD / necessidade:** ${f.jobStatement || '—'}\n**Gatilho:** ${f.trigger || '—'}\n**Passos:**\n${f.steps || '—'}\n**Exceções:**\n${f.exceptions || '—'}\n**Resultado esperado:** ${f.outcome || '—'}\n`,
        )
        .join('\n') + '\n';
  }

  let entitiesMd = '';
  if (data.entities.length === 0) {
    entitiesMd = '*(nenhuma entidade cadastrada)*\n';
  } else {
    entitiesMd =
      data.entities
        .map(
          (e, i) =>
            `### Entidade ${i + 1}: ${e.name || '(sem nome)'}\n**Campos / obrigatoriedades:**\n${e.fieldsNotes || '—'}\n**Relacionamentos:** ${e.relationshipsNotes || '—'}\n`,
        )
        .join('\n') + '\n';
  }

  const nfrLines = [
    `**Segurança / permissões:** ${data.nfr.security || '—'}`,
    `**Desempenho / volume:** ${data.nfr.performance || '—'}`,
    `**Stack / restrições técnicas:** ${data.nfr.stackPreference || '—'}`,
    `**Idioma / locale:** ${data.nfr.languageLocale || '—'}`,
  ].join('\n');

  const header =
    `# Pacote para desenvolvimento (a partir da entrevista)\n\n` +
    `> Use este texto como contexto inicial para implementar **${v.projectName.trim() || 'o sistema'}**. ` +
    `Complete lacunas antes de gerar código. O escopo deve respeitar a secção **Fora de escopo**.\n`;

  const sections =
    block('Objetivo e contexto', [
      `**Nome do projeto / produto:** ${v.projectName || '—'}`,
      `**Problema a resolver:** ${v.problem || '—'}`,
      `**Objetivo do MVP:** ${v.mvpObjective || '—'}`,
      `**Público-alvo / usuários:** ${v.targetAudience || '—'}`,
    ].join('\n')) +
    block('Atores', actorsMd.trim()) +
    block('Fluxos principais', flowsMd.trim()) +
    block('Modelo de dados (rascunho)', entitiesMd.trim()) +
    block('Regras de negócio', data.businessRules) +
    block('Telas, APIs e integrações', data.screensAndApis) +
    block('Requisitos não funcionais', nfrLines) +
    block('Critérios de aceite', data.acceptanceCriteria) +
    block('Fora de escopo', data.outOfScope);

  const trailer =
    `\n---\n` +
    `**Instrução sugerida para a ferramenta de codificação:** ` +
    `Proponha arquitetura mínima viável, camadas de dados e autenticação se aplicável, ` +
    `e um plano de implementação em etapas alinhado ao MVP. Não inclua funcionalidades fora de escopo.\n`;

  return `${header}\n${sections}${trailer}`;
}
