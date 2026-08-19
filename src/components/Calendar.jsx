import { buildMonthCalendar, formatDate } from "../lib/cycle";

const weekDays = ["L", "M", "M", "J", "V", "S", "D"];

export default function Calendar({ cycle, monthDate }) {
  const cells = buildMonthCalendar(monthDate.getFullYear(), monthDate.getMonth(), cycle);
  const title = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(monthDate);

  return (
    <section className="card calendar-card">
      <div className="card-title">
        <div>
          <p className="eyebrow">Calendrier</p>
          <h2>{title}</h2>
        </div>
        <span className="legend-note">Les dates sont estimatives</span>
      </div>

      <div className="weekdays">
        {weekDays.map((day, i) => <span key={i}>{day}</span>)}
      </div>

      <div className="calendar-grid">
        {cells.map((cell, i) => (
          <div key={i} className={`calendar-day ${cell ? "" : "calendar-day--empty"} ${
            cell?.isPeriod ? "is-period" : ""
          } ${cell?.isOvulation ? "is-ovulation" : ""} ${cell?.isFertile ? "is-fertile" : ""}`}>
            {cell && (
              <>
                <span>{cell.date.getDate()}</span>
                {cell.isOvulation && <i title={`Ovulation estimée : ${formatDate(cell.date)}`} />}
              </>
            )}
          </div>
        ))}
      </div>

      <div className="calendar-legend">
        <span><i className="dot dot-period" /> Règles</span>
        <span><i className="dot dot-fertile" /> Fertile</span>
        <span><i className="dot dot-ovulation" /> Ovulation</span>
      </div>
    </section>
  );
}
