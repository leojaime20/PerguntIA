import { useCallback, useEffect, useRef, useState } from 'react';
import type { InterviewPayload } from '../types/interview';
import { emptyInterviewPayload } from '../types/interview';
import { clearInterviewStorage, loadInterview, saveInterview } from '../lib/storage';

export type WizardStepMeta = {
  id: string;
  title: string;
  subtitle: string;
};

export const STEP_METAS: WizardStepMeta[] = [
  {
    id: 'vision',
    title: 'Visão e problema',
    subtitle: 'Contexto do projeto e objetivo do MVP.',
  },
  {
    id: 'actors',
    title: 'Atores e permissões',
    subtitle: 'Papéis, responsabilidades e o que pode ou não fazer cada um.',
  },
  {
    id: 'flows',
    title: 'Fluxos e cenários',
    subtitle: 'JTBD: quando / quero / para — passos felizes e exceções.',
  },
  {
    id: 'entities',
    title: 'Dados e entidades',
    subtitle: 'O que existe no domínio, campos obrigatórios e relacionamentos.',
  },
  {
    id: 'rules',
    title: 'Regras de negócio',
    subtitle: 'Regras explícitas, numeradas quando possível.',
  },
  {
    id: 'screens',
    title: 'Telas, APIs e integrações',
    subtitle: 'O que aparece onde, pontos com sistemas externos.',
  },
  {
    id: 'nfr',
    title: 'Não funcionais',
    subtitle: 'Segurança, volume, SLA, stack ou restrições técnicas.',
  },
  {
    id: 'export',
    title: 'Aceite e exportação',
    subtitle: 'Critérios objetivos e pacote para o desenvolvimento.',
  },
];

export type UseInterviewWizardReturn = {
  stepIndex: number;
  totalSteps: number;
  stepMeta: WizardStepMeta;
  data: InterviewPayload;
  setData: (next: InterviewPayload | ((prev: InterviewPayload) => InterviewPayload)) => void;
  goNext: () => void;
  goPrev: () => void;
  goToStep: (index: number) => void;
  resetAll: () => void;
};

export function useInterviewWizard(): UseInterviewWizardReturn {
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setDataState] = useState<InterviewPayload>(() => loadInterview());
  const isFirstHydration = useRef(true);

  const setData: UseInterviewWizardReturn['setData'] = useCallback((next) => {
    setDataState((prev) => (typeof next === 'function' ? next(prev) : next));
  }, []);

  useEffect(() => {
    if (isFirstHydration.current) {
      isFirstHydration.current = false;
      return;
    }
    saveInterview(data);
  }, [data]);

  const goNext = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, STEP_METAS.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);

  const goToStep = useCallback((index: number) => {
    setStepIndex(() => Math.max(0, Math.min(index, STEP_METAS.length - 1)));
  }, []);

  const resetAll = useCallback(() => {
    clearInterviewStorage();
    setDataState(emptyInterviewPayload());
    setStepIndex(0);
  }, []);

  return {
    stepIndex,
    totalSteps: STEP_METAS.length,
    stepMeta: STEP_METAS[stepIndex]!,
    data,
    setData,
    goNext,
    goPrev,
    goToStep,
    resetAll,
  };
}
