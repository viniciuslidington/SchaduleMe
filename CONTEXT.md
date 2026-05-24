# ScheduleMe

ScheduleMe helps a user shape recurring obligations and desired activities into a coherent weekly routine. The core planning object is the user's own weekly routine, not an external synced calendar.

## Product principles

- The app should reduce planning effort for the user instead of exposing a blank calendar that requires manual scheduling.
- Defaults are acceptable when they simplify the first routine, but the user must be able to adjust the resulting routine.
- The MVP should optimize a recurring weekly routine, not a general-purpose task manager.

## Language

**Entrada Guiada**:
A short intake flow that collects only the information needed to create an initial routine.
_Avoid_: Formulario completo, configuracao avancada inicial

**Rotina Semanal**:
A recurring plan for how the user intends to allocate their week across obligations and activities.
_Avoid_: Calendario, agenda sincronizada

**Compromisso Fixo**:
An obligation or activity that must happen on specific days and times.
_Avoid_: Evento fixo, demanda fixa

**Atividade Flexivel**:
An activity the user wants to fit into the week without a mandatory day and time.
_Avoid_: Demanda solta, tarefa solta

**Restricao de Bem-estar**:
A user-adjustable personal limit, seeded from defaults, that prevents the weekly routine from becoming unsustainable.
_Avoid_: Preferencia, sugestao de saude

**Sugestao de Rotina**:
A proposed weekly routine generated from the user's fixed commitments, flexible activities, and well-being constraints.
_Avoid_: Opcao de rotina, alternativa de rotina

**Rotina Ativa**:
The weekly routine the user currently intends to follow.
_Avoid_: Rotina final, calendario ativo

**Bloco Planejado**:
A scheduled time block inside a suggested or active weekly routine.
_Avoid_: Evento, tarefa agendada

**Lembrete de Rotina**:
An optional notification tied to a planned block in the user's active routine.
_Avoid_: Alarme obrigatorio, notificacao de calendario

**Ajuste de Rotina**:
A user change to a suggested or active routine without restarting the planning flow.
_Avoid_: Recriar rotina, editar calendario manualmente

**Plano de Estudo**:
A plan of study sessions generated for one of the user's academic goals.
_Avoid_: Estudo, planejamento academico generico

**Solicitacao de Plano de Estudo**:
An explicit user request to create a study plan for an academic goal.
_Avoid_: Deteccao automatica de estudo

**Janela de Disponibilidade**:
A time range where the user allows ScheduleMe to place flexible activities.
_Avoid_: Horario livre presumido, buraco na agenda

**Prioridade de Planejamento**:
The relative importance of a flexible activity when not everything can fit into the weekly routine.
_Avoid_: Urgencia, importancia generica

**Conflito de Rotina**:
A situation where the requested commitments, activities, and constraints cannot produce a viable weekly routine.
_Avoid_: Erro de agendamento, falha do calendario

## Relationships

- A **Rotina Semanal** belongs to exactly one user.
- An **Entrada Guiada** produces the initial inputs for a **Sugestao de Rotina**.
- A **Rotina Semanal** contains zero or more **Compromissos Fixos**.
- A **Rotina Semanal** contains zero or more **Atividades Flexiveis**.
- A **Rotina Semanal** may include sessions from zero or more **Planos de Estudo**.
- A **Sugestao de Rotina** may become the user's **Rotina Ativa** after user acceptance or adjustment.
- A **Rotina Ativa** is the user's accepted **Rotina Semanal**.
- A **Sugestao de Rotina** contains zero or more **Blocos Planejados**.
- A **Rotina Ativa** contains zero or more **Blocos Planejados**.
- A **Bloco Planejado** may have zero or more **Lembretes de Rotina**.
- An **Ajuste de Rotina** may change a **Sugestao de Rotina** before acceptance or update the **Rotina Ativa** after acceptance.
- A **Sugestao de Rotina** is generated from **Compromissos Fixos**, **Atividades Flexiveis**, and **Restricoes de Bem-estar**.
- A **Sugestao de Rotina** may place flexible activities only inside **Janelas de Disponibilidade**.
- A **Rotina Semanal** is valid only when it respects the user's **Restricoes de Bem-estar**.
- A **Compromisso Fixo** has a defined time window.
- An **Atividade Flexivel** needs a target duration or frequency before it can be scheduled.
- An **Atividade Flexivel** may have a **Prioridade de Planejamento**.
- A **Conflito de Rotina** occurs when the requested plan cannot respect all required commitments, activities, availability windows, and well-being constraints.
- A **Plano de Estudo** is created only from a **Solicitacao de Plano de Estudo**.
- A **Plano de Estudo** produces study sessions that must fit within the user's **Rotina Semanal**.

## Example dialogue

> **Dev:** "Should the app import the user's Google Calendar before creating a **Rotina Semanal**?"
> **Domain expert:** "No. The **Rotina Semanal** is created inside ScheduleMe from the user's stated obligations and activities."
>
> **Dev:** "Is exercise a **Compromisso Fixo**?"
> **Domain expert:** "Only if the user says it has a fixed time. If the user just wants to train three times per week, it is an **Atividade Flexivel**."
>
> **Dev:** "If all requested activities technically fit into empty slots, should we schedule them?"
> **Domain expert:** "Only if they still respect the user's **Restricoes de Bem-estar**. A full week is not automatically a viable week."
>
> **Dev:** "Should the app generate several routine options?"
> **Domain expert:** "Not in the MVP. It should create one **Sugestao de Rotina** that the user can accept or adjust."
>
> **Dev:** "Is every study request just an **Atividade Flexivel**?"
> **Domain expert:** "No. A simple request like studying five hours per week is an **Atividade Flexivel**, but study tied to academic goals belongs to a **Plano de Estudo**."
>
> **Dev:** "Should the app create study sessions just because the user has college classes?"
> **Domain expert:** "No. College classes are **Compromissos Fixos**. A **Plano de Estudo** is created only after a **Solicitacao de Plano de Estudo**."
>
> **Dev:** "Should the user manually fill a weekly calendar from scratch?"
> **Domain expert:** "No. The app starts with an **Entrada Guiada** and generates a **Sugestao de Rotina**."
>
> **Dev:** "Can ScheduleMe place exercise in any empty gap?"
> **Domain expert:** "No. It can place flexible activities only inside the user's **Janelas de Disponibilidade** and only if the routine remains viable."
>
> **Dev:** "If the requested routine does not fit, should ScheduleMe silently drop lower-value activities?"
> **Domain expert:** "No. It should surface a **Conflito de Rotina** and use **Prioridade de Planejamento** to help the user choose what to reduce, move, or relax."
>
> **Dev:** "When does a suggestion become the user's actual routine?"
> **Domain expert:** "When the user accepts or adjusts it. After that it becomes the **Rotina Ativa** made of **Blocos Planejados**."
>
> **Dev:** "Are reminders required before a routine is valid?"
> **Domain expert:** "No. **Lembretes de Rotina** are optional notifications tied to the **Rotina Ativa**, not part of the scheduling rules."
>
> **Dev:** "If the generated routine is almost right, should the user restart the planning flow?"
> **Domain expert:** "No. The user should make an **Ajuste de Rotina** to the suggestion or active routine."

## Flagged ambiguities

- "calendario" was used to mean the app's internal planning object, not an external synced calendar. Resolved: use **Rotina Semanal** for the internal plan.
- "demanda" was used for both fixed obligations and schedulable activities. Resolved: use **Compromisso Fixo** when the time is mandatory and **Atividade Flexivel** when the app may choose the time.
- "solta na semana" was used to mean flexible within a recurring week, not a one-off task with an arbitrary due date. Resolved: model it as **Atividade Flexivel** in the MVP.
