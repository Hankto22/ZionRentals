import React, { useState } from "react";

type JobStatus = "pending" | "onroute" | "done";

type Job = {
  id: string;
  customer: string;
  pickup: string;
  dropoff: string;
  time: string;
  car: string;
  status: JobStatus;
};

const dummyJobs: Job[] = [
  {
    id: "JOB-001",
    customer: "Alex Carter",
    pickup: "JKIA Terminal 1A",
    dropoff: "Westlands, Nairobi",
    time: "10:30",
    car: "Range Rover Vogue",
    status: "pending",
  },
  {
    id: "JOB-002",
    customer: "Mary W.",
    pickup: "Karen",
    dropoff: "Nairobi CBD",
    time: "14:00",
    car: "Tesla Model S Plaid",
    status: "onroute",
  },
];

export const DriverJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState(dummyJobs);

  const updateStatus = (id: string, status: JobStatus) => {
    setJobs((js) => js.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-6">
      <h2 className="mb-4 text-xl tracking-[0.25em]">Driver Panel</h2>

      <div className="space-y-3">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-4 text-xs"
          >
            <p className="text-slate-300">
              {job.customer} · {job.car}
            </p>
            <p className="text-slate-500 mt-1">
              {job.pickup} → {job.dropoff}
            </p>
            <p className="text-slate-500">Time: {job.time}</p>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => updateStatus(job.id, "onroute")}
                className={`flex-1 rounded-full border px-3 py-1 ${
                  job.status === "onroute"
                    ? "border-cyan-400 text-cyan-300"
                    : "border-slate-700 text-slate-300"
                }`}
              >
                On route
              </button>
              <button
                onClick={() => updateStatus(job.id, "done")}
                className={`flex-1 rounded-full border px-3 py-1 ${
                  job.status === "done"
                    ? "border-emerald-400 text-emerald-300"
                    : "border-slate-700 text-slate-300"
                }`}
              >
                Complete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};