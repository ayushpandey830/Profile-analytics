export default function SportFilter({ selectedSport, setSelectedSport }) {
    const sports = ["All", "Tennis", "Cricket", "Football", "Basketball", "Hockey"];

    return (
        <div className="flex flex-wrap gap-3 justify-center mb-4">
            {sports.map((sport) => (
                <button
                    key={sport}
                    onClick={() => setSelectedSport(sport)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedSport === sport
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                >
                    {sport}
                </button>
            ))}
        </div>
    );
}
