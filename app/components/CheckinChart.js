"use client";
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function CheckinChart({ data, title }) {
    const [view, setView] = useState("table");

    const chartData = {
        labels: data.map((d) => d.date),
        datasets: [
            {
                label: "Hours",
                data: data.map((d) => {
                    const inTime = new Date(`1970-01-01T${d.checkIn}:00`);
                    const outTime = new Date(`1970-01-01T${d.checkOut}:00`);
                    return (outTime - inTime) / (1000 * 60 * 60);
                }),
                backgroundColor: "rgba(59, 130, 246, 0.7)",
            },
        ],
    };

    return (
        <div className="bg-white shadow rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">{title}</h2>
                <button
                    className="text-sm font-[600] text-[#FFFFFF] px-[1rem] py-[0.5rem] border-[1px] border-[#939393] rounded-[0.5rem] bg-[#3127F5] hover:[#3127F5]/50"
                    onClick={() => setView(view === "chart" ? "table" : "chart")}
                >
                    {view === "chart" ? "Show Table" : "Show Chart"}
                </button>
            </div>

            {view === "chart" ? (
                <div className="h-48">
                    <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
            ) : (
                <table className="w-full border border-gray-200 text-sm shadow-sm rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-gradient-to-r from-blue-50 to-blue-100 text-gray-700">
                            <th className="px-3 py-2 text-left font-semibold">Date</th>
                            <th className="px-3 py-2 text-left font-semibold">Check-in</th>
                            <th className="px-3 py-2 text-left font-semibold">Check-out</th>
                            <th className="px-3 py-2 text-center font-semibold">Hours</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((d, idx) => {
                            const inTime = new Date(`1970-01-01T${d.checkIn}:00`);
                            const outTime = new Date(`1970-01-01T${d.checkOut}:00`);
                            const hours = ((outTime - inTime) / (1000 * 60 * 60)).toFixed(2);
                            return (
                                <tr
                                    key={idx}
                                    className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                                        } hover:bg-blue-50 transition-colors`}
                                >
                                    <td className="px-3 py-2">{d.date}</td>
                                    <td className="px-3 py-2">{d.checkIn}</td>
                                    <td className="px-3 py-2">{d.checkOut}</td>
                                    <td className="px-3 py-2 text-center font-medium text-blue-600">
                                        {hours}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>


            )}
        </div>
    );
}
