export type Actor = {
  id: string;
  name: string;
  roleDescription: string;
  permissionsNotes: string;
};

export type Flow = {
  id: string;
  name: string;
  jobStatement: string;
  trigger: string;
  steps: string;
  exceptions: string;
  outcome: string;
};

export type EntityRecord = {
  id: string;
  name: string;
  fieldsNotes: string;
  relationshipsNotes: string;
};

export type InterviewVision = {
  projectName: string;
  problem: string;
  mvpObjective: string;
  targetAudience: string;
};

export type InterviewNfr = {
  security: string;
  performance: string;
  stackPreference: string;
  languageLocale: string;
};

export type InterviewPayload = {
  vision: InterviewVision;
  actors: Actor[];
  flows: Flow[];
  entities: EntityRecord[];
  businessRules: string;
  screensAndApis: string;
  nfr: InterviewNfr;
  acceptanceCriteria: string;
  outOfScope: string;
};

export function uid(): string {
  return crypto.randomUUID();
}

export const emptyInterviewPayload = (): InterviewPayload => ({
  vision: {
    projectName: '',
    problem: '',
    mvpObjective: '',
    targetAudience: '',
  },
  actors: [],
  flows: [],
  entities: [],
  businessRules: '',
  screensAndApis: '',
  nfr: {
    security: '',
    performance: '',
    stackPreference: '',
    languageLocale: 'pt-BR',
  },
  acceptanceCriteria: '',
  outOfScope: '',
});
