import React, { useState } from 'react';
import { Check, CheckCircle2, Heart, RotateCcw, Send } from 'lucide-react';

const FEEDBACK_KEY = 'ugoke_feedback_demo_v1';

const RATINGS = [
  { value: 1, label: 'Muy difícil' },
  { value: 2, label: 'Algo difícil' },
  { value: 3, label: 'Normal' },
  { value: 4, label: 'Fácil' },
  { value: 5, label: 'Muy fácil' }
];

const CONFIDENCE_OPTIONS = [
  { id: 'total', label: 'Sí, me siento seguro/a para usar Ugoke por mi cuenta' },
  { id: 'bastante', label: 'Bastante, aunque tal vez repase algún paso' },
  { id: 'poco', label: 'Todavía necesito un poco más de práctica o ayuda' }
];

const HELPFUL_FEATURES = [
  'Guía de acceso directo en el celular',
  'Práctica de ingreso sin riesgo',
  'Audio-guías en cada módulo',
  'Opciones de lectura (letra, contraste, dislexia)',
  'Simulador de situaciones cotidianas',
  'Video tutorial paso a paso'
];

function readSavedFeedback() {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveFeedback(entry) {
  try {
    window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(entry));
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

function clearSavedFeedback() {
  try {
    window.localStorage.removeItem(FEEDBACK_KEY);
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

export default function UsabilitySurvey() {
  const [savedEntry, setSavedEntry] = useState(() =>
    typeof window !== 'undefined' ? readSavedFeedback() : null
  );
  const [rating, setRating] = useState(savedEntry?.rating ?? null);
  const [confidence, setConfidence] = useState(savedEntry?.confidence ?? '');
  const [helpful, setHelpful] = useState(savedEntry?.helpful ?? []);
  const [comment, setComment] = useState(savedEntry?.comment ?? '');
  const [error, setError] = useState('');

  const toggleFeature = (feature) => {
    setHelpful((prev) =>
      prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      setError('Elegí una puntuación del 1 al 5 para contarnos qué tan fácil te resultó.');
      return;
    }

    const entry = {
      rating,
      confidence,
      helpful,
      comment: comment.trim(),
      submittedAt: new Date().toISOString()
    };

    saveFeedback(entry);
    setSavedEntry(entry);
    setError('');
  };

  const handleReset = () => {
    clearSavedFeedback();
    setSavedEntry(null);
    setRating(null);
    setConfidence('');
    setHelpful([]);
    setComment('');
    setError('');
  };

  if (savedEntry) {
    const chosenRating = RATINGS.find((r) => r.value === savedEntry.rating);
    return (
      <div className="no-print panel space-y-5 animate-aparecer" aria-live="polite">
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="titulo-seccion">¡Gracias por contarnos cómo te fue!</h2>
            <p className="texto-suave">
              Tu respuesta quedó registrada en este dispositivo. Nos ayuda a seguir haciendo esta guía más clara y accesible.
            </p>
          </div>
        </div>

        <dl className="rounded-2xl bg-ugoke-50 dark:bg-slate-800 p-4 sm:p-5 space-y-3 text-sm">
          <div>
            <dt className="text-xs font-bold text-ugoke-700 dark:text-ugoke-200">Facilidad de uso</dt>
            <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
              {savedEntry.rating} de 5 — {chosenRating?.label}
            </dd>
          </div>

          {savedEntry.confidence && (
            <div>
              <dt className="text-xs font-bold text-ugoke-700 dark:text-ugoke-200">Confianza al usar Ugoke</dt>
              <dd className="text-slate-800 dark:text-slate-100 mt-0.5">
                {CONFIDENCE_OPTIONS.find((opt) => opt.id === savedEntry.confidence)?.label}
              </dd>
            </div>
          )}

          {savedEntry.helpful?.length > 0 && (
            <div>
              <dt className="text-xs font-bold text-ugoke-700 dark:text-ugoke-200">Lo que más te sirvió</dt>
              <dd className="text-slate-800 dark:text-slate-100 mt-0.5">{savedEntry.helpful.join(' · ')}</dd>
            </div>
          )}

          {savedEntry.comment && (
            <div>
              <dt className="text-xs font-bold text-ugoke-700 dark:text-ugoke-200">Tu comentario</dt>
              <dd className="text-slate-800 dark:text-slate-100 mt-0.5">{savedEntry.comment}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-2xs text-slate-600 dark:text-slate-400">
            Modo demostración: las respuestas se guardan solo de forma local en tu navegador.
          </p>
          <button type="button" onClick={handleReset} className="btn btn-suave">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Enviar otra respuesta</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="no-print panel space-y-7">
      <div className="space-y-1">
        <span className="chip">
          <Heart className="w-4 h-4" aria-hidden="true" />
          Encuesta breve · anónima
        </span>
        <h2 className="titulo-seccion">Contanos tu experiencia</h2>
        <p className="texto-suave">
          Son cuatro preguntas rápidas. No hace falta poner tu nombre ni tu DNI.
        </p>
      </div>

      {/* Pregunta 1 */}
      <fieldset className="space-y-3">
        <legend className="font-bold text-base text-slate-900 dark:text-white">
          1. ¿Qué tan fácil te resultó usar esta guía? <span className="text-ugoke-600 dark:text-ugoke-200">*</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {RATINGS.map((item) => {
            const isSelected = rating === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setRating(item.value);
                  if (error) setError('');
                }}
                className={`p-3.5 rounded-2xl border-2 text-center transition active:scale-[0.98] flex sm:flex-col items-center justify-between sm:justify-center gap-2 ${
                  isSelected
                    ? 'border-ugoke-600 bg-ugoke-50 text-ugoke-900 dark:border-ugoke-200 dark:bg-slate-800 dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-ugoke-500'
                }`}
              >
                <span className={`w-9 h-9 rounded-full font-display font-semibold text-lg flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-ugoke-600 text-white dark:bg-ugoke-200 dark:text-ugoke-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}>
                  {item.value}
                </span>
                <span className="text-xs font-bold">{item.label}</span>
              </button>
            );
          })}
        </div>
        {error && (
          <p role="alert" className="text-xs font-bold text-rose-700 dark:text-rose-300">
            {error}
          </p>
        )}
      </fieldset>

      {/* Pregunta 2 */}
      <fieldset className="space-y-3">
        <legend className="font-bold text-base text-slate-900 dark:text-white">
          2. Después de recorrer los módulos, ¿te sentís listo/a para usar Ugoke en casa?
        </legend>
        <div className="space-y-2">
          {CONFIDENCE_OPTIONS.map((opt) => {
            const isSelected = confidence === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setConfidence(opt.id)}
                className={`w-full text-left flex items-center gap-3 p-4 rounded-2xl border-2 text-sm font-medium transition active:scale-[0.995] ${
                  isSelected
                    ? 'border-ugoke-600 bg-ugoke-50 text-slate-900 dark:border-ugoke-200 dark:bg-slate-800 dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-ugoke-500'
                }`}
              >
                <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'border-ugoke-600 bg-ugoke-600 text-white dark:border-ugoke-200 dark:bg-ugoke-200 dark:text-ugoke-950'
                    : 'border-slate-400 dark:border-slate-500'
                }`}>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                </span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Pregunta 3 */}
      <fieldset className="space-y-3">
        <legend className="font-bold text-base text-slate-900 dark:text-white">
          3. ¿Qué recursos te resultaron más útiles? <span className="font-normal text-xs text-slate-600 dark:text-slate-400">(Podés marcar varios)</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {HELPFUL_FEATURES.map((feature) => {
            const isSelected = helpful.includes(feature);
            return (
              <button
                key={feature}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                onClick={() => toggleFeature(feature)}
                className={`text-left flex items-center gap-3 p-3.5 rounded-2xl border-2 text-sm font-medium transition active:scale-[0.99] ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-ugoke-500'
                }`}
              >
                <span className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'border-slate-400 dark:border-slate-500'
                }`}>
                  {isSelected && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                </span>
                <span>{feature}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Pregunta 4 */}
      <div className="space-y-2">
        <label htmlFor="feedback-comment" className="block font-bold text-base text-slate-900 dark:text-white">
          4. ¿Hay algo que mejorarías o que te gustaría agregar? <span className="font-normal text-xs text-slate-600 dark:text-slate-400">(Opcional)</span>
        </label>
        <textarea
          id="feedback-comment"
          rows={3}
          maxLength={600}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Por ejemplo: algún paso que no haya quedado claro, o algo que te gustó..."
          className="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-ugoke-600 focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-2xs text-slate-600 dark:text-slate-400">
          Modo demostración: tu respuesta se guarda únicamente en este navegador.
        </p>
        <button type="submit" className="btn btn-primario shrink-0">
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Enviar mi opinión</span>
        </button>
      </div>
    </form>
  );
}
