// components/ExperienceTimeline.tsx
import { profile } from "@/data/profile";

export function ExperienceTimeline() {
  return (
    <div className="space-y-10">
      {profile.experience.map((job) => (
        <div key={job.role + job.company} className="flex gap-4">
          <div className="w-24 text-xs text-neutral-400 shrink-0 mt-1">
            {job.period}
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-sm md:text-base font-semibold text-neutral-50">
              {job.role} •{" "}
              <span className="text-neutral-300">{job.company}</span>
            </h3>
            <p className="text-xs text-neutral-400">{job.location}</p>
            <ul className="mt-2 space-y-1.5 text-sm text-neutral-200">
              {job.bullets.map((b) => (
                <li key={b} className="leading-snug">
                  • {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
