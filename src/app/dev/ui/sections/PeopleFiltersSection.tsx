
"use client";

import * as React from "react";

import {
  PeopleFilters,
  type PeopleFiltersProps,
} from "@/components/people/PeopleFilters";
import { useQueryState } from "@/lib/hooks/useQueryState";

const batches = ["2024", "2025", "2026", "2027"];

const skills = [
  "React",
  "Next.js",
  "Python",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
];

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "AI Engineer",
];

export function PeopleFiltersSection() {
  const [query, setQuery] = useQueryState({
    q: "",
    batch: "",
    role: "",
    skills: "",
  });

  const [emptyValue, setEmptyValue] =
    React.useState<PeopleFiltersProps["value"]>({
      skills: [],
    });

  const activeValue = React.useMemo<
    PeopleFiltersProps["value"]
  >(
    () => ({
      q: query.q || "",
      batch: query.batch || "",
      role: query.role || "",
      skills: query.skills
        ? query.skills.split(",").filter(Boolean)
        : [],
    }),
    [query],
  );

  const handleActiveChange = (
    next: PeopleFiltersProps["value"],
  ) => {
    setQuery({
      ...(next.q !== query.q ? { q: next.q ?? "" } : {}),
      batch: next.batch ?? "",
      role: next.role ?? "",
      skills: next.skills.join(","),
    });
  };

  return (
    <section id="people-filters" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">
          PeopleFiltersSection
        </h2>
        <p className="mt-1 text-sm text-fg3">
          Search, batch and role selection, skill chips,
          active filters, and responsive mobile filter sheet.
        </p>
      </div>

      <div className="space-y-8 rounded-xl border border-line-strong bg-card p-5">
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">
            No filters selected
          </h3>

          <PeopleFilters
            batches={batches}
            skills={skills}
            roles={roles}
            value={emptyValue}
            onChange={setEmptyValue}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">
            URL-synced filters
          </h3>

          <PeopleFilters
            batches={batches}
            skills={skills}
            roles={roles}
            value={activeValue}
            onChange={handleActiveChange}
          />
        </div>
      </div>
    </section>
  );
}

export default PeopleFiltersSection;
