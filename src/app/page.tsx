const weekdays = [
  {
    day: "Seg",
    blocks: [
      { label: "Trabalho", time: "08:00 - 17:00", type: "fixed" },
      { label: "Faculdade", time: "19:00 - 22:00", type: "fixed" },
    ],
  },
  {
    day: "Ter",
    blocks: [
      { label: "Trabalho", time: "08:00 - 17:00", type: "fixed" },
      { label: "Treino", time: "18:00 - 18:50", type: "flexible" },
    ],
  },
  {
    day: "Qua",
    blocks: [
      { label: "Trabalho", time: "08:00 - 17:00", type: "fixed" },
      { label: "Estudo", time: "20:00 - 21:00", type: "study" },
    ],
  },
  {
    day: "Qui",
    blocks: [
      { label: "Trabalho", time: "08:00 - 17:00", type: "fixed" },
      { label: "Terapia", time: "18:30 - 19:20", type: "fixed" },
    ],
  },
  {
    day: "Sex",
    blocks: [
      { label: "Trabalho", time: "08:00 - 17:00", type: "fixed" },
      { label: "Curso", time: "19:00 - 20:30", type: "flexible" },
    ],
  },
];

export default function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Rotina Ativa</p>
          <h1>ScheduleMe</h1>
        </div>
        <button className="primary-button" type="button">
          Nova rotina
        </button>
      </header>

      <section className="workspace" aria-label="Resumo da rotina semanal">
        <aside className="intake-panel" aria-label="Entrada guiada">
          <p className="panel-label">Entrada guiada</p>
          <h2>Semana inicial</h2>
          <dl className="stats">
            <div>
              <dt>Compromissos fixos</dt>
              <dd>11</dd>
            </div>
            <div>
              <dt>Atividades flexíveis</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Conflitos</dt>
              <dd>0</dd>
            </div>
          </dl>
        </aside>

        <section className="week-board" aria-label="Blocos planejados">
          {weekdays.map((weekday) => (
            <article className="day-column" key={weekday.day}>
              <h2>{weekday.day}</h2>
              <div className="block-list">
                {weekday.blocks.map((block) => (
                  <div
                    className={`routine-block ${block.type}`}
                    key={`${weekday.day}-${block.label}`}
                  >
                    <span>{block.time}</span>
                    <strong>{block.label}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
