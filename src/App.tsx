import { useInterviewWizard } from './state/useInterviewWizard';
import { Progress } from './components/Progress';
import { WizardLayout } from './components/WizardLayout';
import { StepVision } from './steps/StepVision';
import { StepActors } from './steps/StepActors';
import { StepFlows } from './steps/StepFlows';
import { StepEntities } from './steps/StepEntities';
import { StepRules } from './steps/StepRules';
import { StepScreens } from './steps/StepScreens';
import { StepNfr } from './steps/StepNfr';
import { StepExport } from './steps/StepExport';

function StepRouter(props: {
  stepId: string;
  data: ReturnType<typeof useInterviewWizard>['data'];
  setData: ReturnType<typeof useInterviewWizard>['setData'];
}) {
  const { stepId, data, setData } = props;

  switch (stepId) {
    case 'vision':
      return <StepVision data={data} onChange={(next) => setData(next)} />;
    case 'actors':
      return <StepActors data={data} onChange={(next) => setData(next)} />;
    case 'flows':
      return <StepFlows data={data} onChange={(next) => setData(next)} />;
    case 'entities':
      return <StepEntities data={data} onChange={(next) => setData(next)} />;
    case 'rules':
      return <StepRules data={data} onChange={(next) => setData(next)} />;
    case 'screens':
      return <StepScreens data={data} onChange={(next) => setData(next)} />;
    case 'nfr':
      return <StepNfr data={data} onChange={(next) => setData(next)} />;
    case 'export':
      return <StepExport data={data} onChange={(next) => setData(next)} />;
    default:
      return <StepVision data={data} onChange={(next) => setData(next)} />;
  }
}

export function App() {
  const wizard = useInterviewWizard();
  const { stepIndex, totalSteps, stepMeta, data, setData, goNext, goPrev, resetAll } = wizard;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  const handleReset = () => {
    if (typeof window === 'undefined') {
      resetAll();
      return;
    }
    const ok = window.confirm('Limpar todos os campos e o armazenamento local? Esta ação não pode ser desfeita.');
    if (ok) resetAll();
  };

  return (
    <div className="app-root">
      <a className="skip-link" href="#conteudo-principal">
        Ir para o formulário
      </a>
      <WizardLayout
        eyebrow="PerguntIA"
        title={stepMeta.title}
        subtitle={stepMeta.subtitle}
        progress={<Progress currentStep={stepIndex} totalSteps={totalSteps} />}
        footer={
          <div className="footer-bar">
            <div className="footer-bar__left">
              <button type="button" className="button button_ghost" onClick={handleReset}>
                Limpar dados
              </button>
            </div>
            <nav className="footer-bar__nav" aria-label="Navegação do assistente">
              <button type="button" className="button button_secondary" onClick={goPrev} disabled={isFirst}>
                Anterior
              </button>
              <button type="button" className="button button_primary" onClick={goNext} disabled={isLast}>
                Próximo
              </button>
            </nav>
          </div>
        }
      >
        <p className="privacy" role="status">
          Os dados ficam apenas neste navegador (armazenamento local). Nada é enviado a um servidor por esta página.
        </p>
        <div id="conteudo-principal" tabIndex={-1}>
          <StepRouter stepId={stepMeta.id} data={data} setData={setData} />
        </div>
      </WizardLayout>
    </div>
  );
}
