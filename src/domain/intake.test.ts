import { describe, expect, it } from "vitest";
import { initialDraft, initialIntake, isInitialRoutineReady, validateIntakeDraft } from "./intake";

describe("validateIntakeDraft", () => {
  it("requires a title for fixed commitments", () => {
    const errors = validateIntakeDraft({ ...initialDraft, title: "" });

    expect(errors).toContain("Informe um nome.");
  });

  it("requires a valid time window for fixed commitments", () => {
    const errors = validateIntakeDraft({
      ...initialDraft,
      title: "Trabalho",
      startTime: "17:00",
      endTime: "08:00",
    });

    expect(errors).toContain("Informe um horario final maior que o inicial.");
  });

  it("requires duration and frequency for flexible activities", () => {
    const errors = validateIntakeDraft({
      ...initialDraft,
      kind: "flexible",
      title: "Treino",
      durationMinutes: 0,
      sessionsPerWeek: 0,
    });

    expect(errors).toContain("Informe uma duracao maior que zero.");
    expect(errors).toContain("Informe uma frequencia entre 1 e 14 vezes por semana.");
  });
});

describe("isInitialRoutineReady", () => {
  it("requires one fixed commitment, one flexible activity, and one availability window", () => {
    expect(isInitialRoutineReady(initialIntake)).toBe(false);

    expect(
      isInitialRoutineReady({
        ...initialIntake,
        fixedCommitments: [
          {
            id: "fixed-1",
            title: "Trabalho",
            day: "Segunda",
            startTime: "08:00",
            endTime: "17:00",
          },
        ],
        flexibleActivities: [
          {
            id: "flexible-1",
            title: "Treino",
            durationMinutes: 50,
            sessionsPerWeek: 3,
          },
        ],
        availabilityWindows: [
          {
            id: "availability-1",
            day: "Segunda",
            startTime: "18:00",
            endTime: "22:00",
          },
        ],
      }),
    ).toBe(true);
  });
});
