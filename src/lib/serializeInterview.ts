import type { InterviewPayload } from '../types/interview';

/** JSON pronto para um segundo prompt (“implemente a partir deste JSON”). */
export function serializeInterviewJson(data: InterviewPayload): string {
  const envelope = {
    meta: {
      generatedBy: 'PerguntIA',
      version: 1,
    },
    interview: data,
  };
  return `${JSON.stringify(envelope, null, 2)}\n`;
}

export function downloadBlob(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
