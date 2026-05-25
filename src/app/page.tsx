import { GuidedIntake } from "@/components/guided-intake";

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

      <GuidedIntake />
    </main>
  );
}
