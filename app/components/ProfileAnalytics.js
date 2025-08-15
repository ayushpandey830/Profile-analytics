"use client";
import { mockProfiles, mockCheckins } from "../data/mockData";
import { useState } from "react";
import CheckinChart from "./CheckinChart";

export default function ProfileAnalytics() {
    const [selectedSport, setSelectedSport] = useState("All");

    const sports = ["All", ...new Set(mockProfiles.map((p) => p.sport))];

    const filteredProfiles =
        selectedSport === "All"
            ? mockProfiles
            : mockProfiles.filter((p) => p.sport === selectedSport);

    return (
        <div className="space-y-6">
            <div>
                <label className="mr-2 text-[2rem] font-[600]">Filter Profiles by Sport: </label>
                <select
                    value={selectedSport}
                    onChange={(e) => setSelectedSport(e.target.value)}
                    className="border px-3 py-1 rounded text-[1.5rem]"
                >
                    {sports.map((sport, i) => (
                        <option key={i} value={sport}>
                            {sport}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {filteredProfiles.map((profile) => {
                    const checkins = mockCheckins.filter((c) => c.userId === profile.id);
                    return (
                        <CheckinChart
                            key={profile.id}
                            data={checkins}
                            title={`${profile.name} (${profile.sport})`}
                        />
                    );
                })}
            </div>
        </div>
    );
}
