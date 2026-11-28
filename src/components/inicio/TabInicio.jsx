import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import AudioGuideBanner from '../layout/AudioGuideBanner';
import HeroBanner from './HeroBanner';
import MetadataCards from './MetadataCards';
import AccesoDirectoGuide from '../common/AccesoDirectoGuide';
import GeniallyMural from './GeniallyMural';
import ModulesOverview from './ModulesOverview';

export default function TabInicio({ setActiveTab, speech }) {
  const goToVideoTutorial = () => {
    setActiveTab('contacto');
    // Espera a que se muestre el módulo 3 y baja directo hasta el video explicativo
    setTimeout(() => {
      const section = document.getElementById('seccion-video-tutorial');
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('video-tutorial')?.focus({ preventScroll: true });
    }, 150);
  };

  return (
    <section className="space-y-6 md:space-y-8 animate-fadeIn">
      <HeroBanner setActiveTab={setActiveTab} />

      <MetadataCards />

      <AudioGuideBanner
        tabId="inicio"
        tabTitle="¿Preferís escuchar?"
        tabSubtitle="En 30 segundos te contamos de qué se trata y por dónde empezar."
        speech={speech}
      />

      <div className="panel flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4 min-w-0">
          <span className="w-14 h-14 shrink-0 rounded-full bg-ugoke-100 text-ugoke-700 dark:bg-slate-800 dark:text-ugoke-200 flex items-center justify-center">
            <PlayCircle className="w-7 h-7" aria-hidden="true" />
          </span>
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-ugoke-600 dark:text-ugoke-200">
              Video explicativo · 3 min 41 s
            </p>
            <h2 className="font-display font-semibold text-xl text-slate-900 dark:text-white">
              Mirá cómo se usa esta guía paso a paso
            </h2>
            <p className="texto-suave">
              Un recorrido breve por toda la página para orientarte desde el primer minuto.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={goToVideoTutorial}
          className="btn btn-suave shrink-0 self-start sm:self-center"
        >
          <span>Ver el video</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <AccesoDirectoGuide />

      <ModulesOverview onSelectModule={(modId) => setActiveTab(modId)} />

      <GeniallyMural />
    </section>
  );
}
