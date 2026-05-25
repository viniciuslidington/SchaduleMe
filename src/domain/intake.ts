export const weekdays = [
  "Segunda",
  "Terca",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sabado",
  "Domingo",
] as const;

export type Weekday = (typeof weekdays)[number];

export type GuidedInputKind = "fixed" | "flexible" | "availability";

export type FixedCommitment = {
  id: string;
  title: string;
  day: Weekday;
  startTime: string;
  endTime: string;
};

export type FlexibleActivity = {
  id: string;
  title: string;
  durationMinutes: number;
  sessionsPerWeek: number;
};

export type AvailabilityWindow = {
  id: string;
  day: Weekday;
  startTime: string;
  endTime: string;
};

export type WellBeingConstraints = {
  sleepHours: number;
  dailyLoadHours: number;
  bufferMinutes: number;
};

export type RoutineIntake = {
  fixedCommitments: FixedCommitment[];
  flexibleActivities: FlexibleActivity[];
  availabilityWindows: AvailabilityWindow[];
  wellBeingConstraints: WellBeingConstraints;
};

export type IntakeDraft = {
  kind: GuidedInputKind;
  title: string;
  day: Weekday;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  sessionsPerWeek: number;
};

export const defaultWellBeingConstraints: WellBeingConstraints = {
  sleepHours: 7,
  dailyLoadHours: 10,
  bufferMinutes: 15,
};

export const initialIntake: RoutineIntake = {
  fixedCommitments: [],
  flexibleActivities: [],
  availabilityWindows: [],
  wellBeingConstraints: defaultWellBeingConstraints,
};

export const initialDraft: IntakeDraft = {
  kind: "fixed",
  title: "",
  day: "Segunda",
  startTime: "08:00",
  endTime: "09:00",
  durationMinutes: 50,
  sessionsPerWeek: 3,
};

export function validateIntakeDraft(draft: IntakeDraft): string[] {
  const errors: string[] = [];
  const needsTitle = draft.kind === "fixed" || draft.kind === "flexible";
  const needsTimeWindow = draft.kind === "fixed" || draft.kind === "availability";

  if (needsTitle && draft.title.trim().length === 0) {
    errors.push("Informe um nome.");
  }

  if (needsTimeWindow && !isValidTimeWindow(draft.startTime, draft.endTime)) {
    errors.push("Informe um horario final maior que o inicial.");
  }

  if (draft.kind === "flexible") {
    if (!Number.isFinite(draft.durationMinutes) || draft.durationMinutes <= 0) {
      errors.push("Informe uma duracao maior que zero.");
    }

    if (
      !Number.isInteger(draft.sessionsPerWeek) ||
      draft.sessionsPerWeek <= 0 ||
      draft.sessionsPerWeek > 14
    ) {
      errors.push("Informe uma frequencia entre 1 e 14 vezes por semana.");
    }
  }

  return errors;
}

export function addDraftToIntake(intake: RoutineIntake, draft: IntakeDraft): RoutineIntake {
  const id = crypto.randomUUID();
  const title = draft.title.trim();

  if (draft.kind === "fixed") {
    return {
      ...intake,
      fixedCommitments: [
        ...intake.fixedCommitments,
        {
          id,
          title,
          day: draft.day,
          startTime: draft.startTime,
          endTime: draft.endTime,
        },
      ],
    };
  }

  if (draft.kind === "flexible") {
    return {
      ...intake,
      flexibleActivities: [
        ...intake.flexibleActivities,
        {
          id,
          title,
          durationMinutes: draft.durationMinutes,
          sessionsPerWeek: draft.sessionsPerWeek,
        },
      ],
    };
  }

  return {
    ...intake,
    availabilityWindows: [
      ...intake.availabilityWindows,
      {
        id,
        day: draft.day,
        startTime: draft.startTime,
        endTime: draft.endTime,
      },
    ],
  };
}

export function isInitialRoutineReady(intake: RoutineIntake) {
  return (
    intake.fixedCommitments.length > 0 &&
    intake.flexibleActivities.length > 0 &&
    intake.availabilityWindows.length > 0
  );
}

function isValidTimeWindow(startTime: string, endTime: string) {
  return timeToMinutes(endTime) > timeToMinutes(startTime);
}

function timeToMinutes(value: string) {
  const [hours, minutes] = value.split(":").map(Number);

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return Number.NaN;
  }

  return hours * 60 + minutes;
}
