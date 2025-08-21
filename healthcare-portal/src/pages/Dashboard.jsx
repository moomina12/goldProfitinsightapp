import PatientsChart from "../components/PatientsChart";

export default function Dashboard() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
      <PatientsChart />
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-2">Upcoming Appointments</h2>
        <ul className="list-disc pl-5">
          <li>Dr. Smith – 10:00 AM</li>
          <li>Dr. Johnson – 11:30 AM</li>
          <li>Dr. Lee – 2:00 PM</li>
        </ul>
      </div>
    </div>
  );
}
