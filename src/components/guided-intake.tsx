"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  addDraftToIntake,
  GuidedInputKind,
  initialDraft,
  initialIntake,
  IntakeDraft,
  isInitialRoutineReady,
  RoutineIntake,
  validateIntakeDraft,
  weekdays,
  WellBeingConstraints,
} from "@/domain/intake";

const kindLabels: Record<GuidedInputKind, string> = {
  fixed: "Compromisso fixo",
  flexible: "Atividade flexivel",
  availability: "Janela de disponibilidade",
};

export function GuidedIntake() {
  const [intake, setIntake] = useState<RoutineIntake>(initialIntake);
  const [draft, setDraft] = useState<IntakeDraft>(initialDraft);
  const [errors, setErrors] = useState<string[]>([]);
  const ready = isInitialRoutineReady(intake);
  const totalEntries = useMemo(
    () =>
      intake.fixedCommitments.length +
      intake.flexibleActivities.length +
      intake.availabilityWindows.length,
    [intake],
  );

  function updateDraft(nextDraft: Partial<IntakeDraft>) {
    setDraft((current) => ({ ...current, ...nextDraft }));
  }

  function updateConstraints(nextConstraints: Partial<WellBeingConstraints>) {
    setIntake((current) => ({
      ...current,
      wellBeingConstraints: {
        ...current.wellBeingConstraints,
        ...nextConstraints,
      },
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateIntakeDraft(draft);
    setErrors(nextErrors);

    if (nextErrors.length > 0) {
      return;
    }

    setIntake((current) => addDraftToIntake(current, draft));
    setDraft({
      ...initialDraft,
      kind: draft.kind,
      day: draft.day,
      startTime: draft.startTime,
      endTime: draft.endTime,
    });
  }

  return (
    <section className="guided-layout" aria-label="Entrada guiada">
      <aside className="intake-panel" aria-label="Resumo da entrada guiada">
        <p className="panel-label">Entrada guiada</p>
        <h2>Semana inicial</h2>
        <dl className="stats">
          <div>
            <dt>Compromissos fixos</dt>
            <dd>{intake.fixedCommitments.length}</dd>
          </div>
          <div>
            <dt>Atividades flexiveis</dt>
            <dd>{intake.flexibleActivities.length}</dd>
          </div>
          <div>
            <dt>Disponibilidades</dt>
            <dd>{intake.availabilityWindows.length}</dd>
          </div>
        </dl>
        <p className={ready ? "status ready" : "status"} role="status">
          {ready
            ? "Entrada minima pronta para gerar uma sugestao."
            : "Adicione pelo menos um compromisso, uma atividade e uma disponibilidade."}
        </p>
      </aside>

      <section className="intake-workspace">
        <form className="intake-form" onSubmit={handleSubmit} noValidate>
          <div className="segmented-control" aria-label="Tipo de entrada">
            {(Object.keys(kindLabels) as GuidedInputKind[]).map((kind) => (
              <label key={kind}>
                <input
                  checked={draft.kind === kind}
                  name="kind"
                  onChange={() => updateDraft({ kind })}
                  type="radio"
                  value={kind}
                />
                <span>{kindLabels[kind]}</span>
              </label>
            ))}
          </div>

          <div className="form-grid">
            {draft.kind !== "availability" ? (
              <label>
                Nome
                <input
                  aria-label="Nome"
                  onChange={(event) => updateDraft({ title: event.target.value })}
                  placeholder={draft.kind === "fixed" ? "Trabalho" : "Treino"}
                  type="text"
                  value={draft.title}
                />
              </label>
            ) : null}

            {draft.kind !== "flexible" ? (
              <>
                <label>
                  Dia
                  <select
                    aria-label="Dia"
                    onChange={(event) =>
                      updateDraft({ day: event.target.value as IntakeDraft["day"] })
                    }
                    value={draft.day}
                  >
                    {weekdays.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Inicio
                  <input
                    aria-label="Inicio"
                    onChange={(event) => updateDraft({ startTime: event.target.value })}
                    type="time"
                    value={draft.startTime}
                  />
                </label>
                <label>
                  Fim
                  <input
                    aria-label="Fim"
                    onChange={(event) => updateDraft({ endTime: event.target.value })}
                    type="time"
                    value={draft.endTime}
                  />
                </label>
              </>
            ) : (
              <>
                <label>
                  Duracao
                  <input
                    aria-label="Duracao em minutos"
                    min={1}
                    onChange={(event) =>
                      updateDraft({ durationMinutes: Number(event.target.value) })
                    }
                    type="number"
                    value={draft.durationMinutes}
                  />
                </label>
                <label>
                  Frequencia
                  <input
                    aria-label="Frequencia semanal"
                    max={14}
                    min={1}
                    onChange={(event) =>
                      updateDraft({ sessionsPerWeek: Number(event.target.value) })
                    }
                    type="number"
                    value={draft.sessionsPerWeek}
                  />
                </label>
              </>
            )}
          </div>

          {errors.length > 0 ? (
            <div className="validation-box" role="alert">
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          ) : null}

          <button className="primary-button" type="submit">
            Adicionar entrada
          </button>
        </form>

        <section className="constraints-panel" aria-label="Restricoes de bem-estar">
          <p className="panel-label">Padroes editaveis</p>
          <h2>Bem-estar</h2>
          <div className="constraint-grid">
            <label>
              Sono minimo
              <input
                aria-label="Sono minimo"
                min={4}
                onChange={(event) => updateConstraints({ sleepHours: Number(event.target.value) })}
                type="number"
                value={intake.wellBeingConstraints.sleepHours}
              />
            </label>
            <label>
              Carga diaria
              <input
                aria-label="Carga diaria maxima"
                min={1}
                onChange={(event) =>
                  updateConstraints({ dailyLoadHours: Number(event.target.value) })
                }
                type="number"
                value={intake.wellBeingConstraints.dailyLoadHours}
              />
            </label>
            <label>
              Intervalo
              <input
                aria-label="Intervalo entre blocos"
                min={0}
                onChange={(event) =>
                  updateConstraints({ bufferMinutes: Number(event.target.value) })
                }
                type="number"
                value={intake.wellBeingConstraints.bufferMinutes}
              />
            </label>
          </div>
        </section>

        <section className="entry-list" aria-label="Entradas da rotina">
          <div className="entry-list-header">
            <p className="panel-label">Entradas</p>
            <strong>{totalEntries}</strong>
          </div>
          <EntryList intake={intake} />
        </section>
      </section>
    </section>
  );
}

function EntryList({ intake }: { intake: RoutineIntake }) {
  if (
    intake.fixedCommitments.length === 0 &&
    intake.flexibleActivities.length === 0 &&
    intake.availabilityWindows.length === 0
  ) {
    return <p className="empty-state">Nenhuma entrada adicionada ainda.</p>;
  }

  return (
    <div className="entries">
      {intake.fixedCommitments.map((commitment) => (
        <article className="entry-card fixed" key={commitment.id}>
          <span>Compromisso fixo</span>
          <strong>{commitment.title}</strong>
          <p>
            {commitment.day}, {commitment.startTime} - {commitment.endTime}
          </p>
        </article>
      ))}
      {intake.flexibleActivities.map((activity) => (
        <article className="entry-card flexible" key={activity.id}>
          <span>Atividade flexivel</span>
          <strong>{activity.title}</strong>
          <p>
            {activity.sessionsPerWeek}x por semana, {activity.durationMinutes} min
          </p>
        </article>
      ))}
      {intake.availabilityWindows.map((availability) => (
        <article className="entry-card availability" key={availability.id}>
          <span>Disponibilidade</span>
          <strong>{availability.day}</strong>
          <p>
            {availability.startTime} - {availability.endTime}
          </p>
        </article>
      ))}
    </div>
  );
}
