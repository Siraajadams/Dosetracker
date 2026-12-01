import type { Metadata } from "next";
import { EPI_SCHEDULE_SOURCE } from "../../lib/epi-schedule";
import { buildRthSchedule, formatDate, localDate, type VerifiedDose } from "../../lib/rth-schedule";
import styles from "./rth.module.css";

export const metadata: Metadata = { title: "Road to Health | DoseTrack EPI" };
export const dynamic = "force-dynamic";

const demoChild = { name: "Amara M.", dob: "2025-05-12" };
const demoRecords: VerifiedDose[] = [
  { icn: "3201252", dose: 1, administeredOn: "2025-05-12" },
  { icn: "3203131", dose: 0, administeredOn: "2025-05-12" },
  { icn: "3203174", dose: 1, administeredOn: "2025-06-23" },
];

const labels = {
  upcoming: "Upcoming",
  due: "Due today",
  orange: "Overdue",
  red: "Overdue",
  recorded: "Recorded",
  review: "Verify with clinic",
};

export default function RoadToHealthPage() {
  const today = localDate();
  const schedule = buildRthSchedule(demoChild.dob, today, demoRecords);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p>DoseTrack EPI · Digital booklet</p>
        <h1>Road to Health</h1>
        <p>{demoChild.name} · Fictional child · Born {formatDate(demoChild.dob)}</p>
      </header>
      <section className={styles.card} aria-labelledby="immunisations">
        <h2 id="immunisations">Immunisations</h2>
        <p>Estimated due dates use the child’s date of birth and the first age of any scheduled range.</p>
        <ul className={styles.legend} aria-label="Status key">
          <li className={styles.upcoming}>Upcoming or due today</li>
          <li className={styles.orange}>1–90 days overdue</li>
          <li className={styles.red}>More than 90 days overdue</li>
          <li className={styles.recorded}>Administration recorded</li>
        </ul>
        <div className={styles.tableWrap} role="region" aria-label="Immunisation schedule" tabIndex={0}>
          <table className={styles.table}>
            <thead><tr>
              <th scope="col">Vaccine / dose</th>
              <th scope="col">Scheduled age</th>
              <th scope="col">Estimated due date</th>
              <th scope="col">Date given</th>
              <th scope="col">Status</th>
            </tr></thead>
            <tbody>{schedule.map(item => (
              <tr key={item.name + item.age}>
                <th scope="row">{item.name}</th>
                <td>{item.age}</td>
                <td>{formatDate(item.dueOn)}</td>
                <td>{item.administeredOn ? formatDate(item.administeredOn) : "—"}</td>
                <td><span className={`${styles.badge} ${styles[item.status]}`}>
                  {item.status === "orange" || item.status === "red"
                    ? `${item.daysLate} ${item.daysLate === 1 ? "day" : "days"} overdue`
                    : labels[item.status]}
                </span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p>Overdue means there is no matched administration in the booklet. Ask your clinic to confirm missing records and catch-up timing.</p>
        <p>Demo records as of {formatDate(today)}. Doses without a verified product mapping are marked for clinic review once due.</p>
        <a href={EPI_SCHEDULE_SOURCE}>Reference used by the DoseTrack EPI appointment planner</a>
      </section>
    </main>
  );
}
