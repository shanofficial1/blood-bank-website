import React, { useState, useEffect } from "react";
import { Search, Loader2, HeartPulse, Sparkles, FilterX } from "lucide-react";
import SearchDropdown from "../components/SearchDropdown.js";
import DonorCard from "../components/DonorCard.js";
import { donorService, DonorData } from "../services/donorService.js";

const DISTRICTS_WITH_ALL = [
  "All Districts",
  "Alappuzha",
  "Ernakulam",
  "Idukki",
  "Kannur",
  "Kasaragod",
  "Kollam",
  "Kottayam",
  "Kozhikode",
  "Malappuram",
  "Palakkad",
  "Pathanamthitta",
  "Thiruvananthapuram",
  "Thrissur",
  "Wayanad",
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const STATES = ["Kerala"];

export default function FindBlood() {
  const [filters, setFilters] = useState({
    bloodGroup: "O+", // Default selected in mockup
    state: "Kerala",
    district: "All Districts", // Default selected to see broader results
    city: "",
  });

  const [donors, setDonors] = useState<DonorData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Trigger search
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    setError(null);
    setIsLoading(true);

    try {
      const results = await donorService.searchDonors({
        bloodGroup: filters.bloodGroup,
        state: filters.state,
        district: filters.district,
        city: filters.city.trim() || undefined,
      });
      setDonors(results);
      setHasSearched(true);
    } catch (err: any) {
      console.error("Search error:", err);
      setError("Failed to retrieve blood donors. Please check inputs and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Perform a default query on mount so cards are visible right away!
  useEffect(() => {
    handleSearch();
  }, []);

  const handleDropdownChange = (field: "bloodGroup" | "district" | "state", value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, city: e.target.value }));
  };

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-12 bg-[#f8fafc] min-h-screen flex flex-col gap-10" id="find-blood-page">
      
      {/* Header */}
      <div className="text-center space-y-2 select-none">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Find Blood Donors
        </h1>
        <p className="text-slate-500 font-medium text-sm md:text-base max-w-lg mx-auto">
          Search registered blood donors across Kerala by selecting group and location.
        </p>
      </div>

      {/* Search Input Box Card */}
      <section className="max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Blood Group */}
            <SearchDropdown
              label="Blood Group"
              placeholder="Select Group"
              options={BLOOD_GROUPS}
              value={filters.bloodGroup}
              onChange={(val) => handleDropdownChange("bloodGroup", val)}
            />

            {/* State */}
            <SearchDropdown
              label="State"
              placeholder="Select State"
              options={STATES}
              value={filters.state}
              onChange={(val) => handleDropdownChange("state", val)}
              disabled={true} // Defaults to Kerala (readonly as requested)
            />

            {/* District */}
            <SearchDropdown
              label="District"
              placeholder="Select District"
              options={DISTRICTS_WITH_ALL}
              value={filters.district}
              onChange={(val) => handleDropdownChange("district", val)}
            />

            {/* Area / City */}
            <div className="space-y-1">
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
                Area / City
              </label>
              <input
                type="text"
                value={filters.city}
                onChange={handleCityChange}
                placeholder="Enter Area (Optional)"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* Search Button Span */}
            <div className="md:col-span-2 lg:col-span-4 mt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-200"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>Search Donors</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Search Results Grid */}
      <section className="w-full flex-grow flex flex-col justify-center min-h-[300px]">
        {isLoading ? (
          /* Loading View */
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-slate-500 text-sm font-semibold tracking-wide">
              Retrieving available blood donors...
            </p>
          </div>
        ) : error ? (
          /* Error View */
          <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto gap-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-primary flex items-center justify-center border border-red-100">
              <FilterX className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Search Failed</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{error}</p>
            <button
              onClick={() => handleSearch()}
              className="mt-2 text-primary font-bold underline text-sm cursor-pointer"
            >
              Retry search
            </button>
          </div>
        ) : donors.length > 0 ? (
          /* Success Grid View */
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 select-none">
              <span className="text-xs font-bold text-primary bg-red-50 py-1 px-3 rounded-full border border-red-100">
                Matches Found: {donors.length}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Showing donors in {filters.district} matching {filters.bloodGroup}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
              {donors.map((donor) => (
                <DonorCard key={donor._id} donor={donor} />
              ))}
            </div>
          </div>
        ) : hasSearched ? (
          /* Empty State View */
          <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4 border border-slate-200 shadow-inner">
              <Search className="w-8 h-8 opacity-60" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-1">No donors found</h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              We couldn't find any donors matching blood group <span className="font-bold text-primary">{filters.bloodGroup}</span> in <span className="font-bold text-slate-800">{filters.district}</span>. Try adjusting your filter parameters.
            </p>
            <button
              onClick={() => {
                setFilters({
                  bloodGroup: "A+",
                  state: "Kerala",
                  district: "All Districts",
                  city: "",
                });
                // Slight timeout to let filters update before fetching
                setTimeout(() => {
                  handleSearch();
                }, 50);
              }}
              className="mt-6 text-primary font-bold underline hover:opacity-80 transition-all text-sm cursor-pointer"
            >
              Reset all search filters
            </button>
          </div>
        ) : null}
      </section>

      {/* Map Backdrop Section (Visual Context matching mockup) */}
      <section className="w-full h-80 relative overflow-hidden rounded-3xl border border-slate-100 shadow-xl mt-8">
        <div className="absolute inset-0 bg-slate-50 flex items-center justify-center">
          <div className="text-center p-6 z-10 bg-white/95 rounded-2xl shadow-xl border border-slate-100 max-w-sm mx-4 space-y-2 select-none">
            <HeartPulse className="w-8 h-8 text-primary mx-auto animate-pulse" />
            <h3 className="font-bold text-lg text-slate-800">Search by Area</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Our regional mapping connects you directly to blood donors nearest to your active hospitals and clinical hubs in Kerala.
            </p>
          </div>
          <img
            className="absolute inset-0 w-full h-full object-cover opacity-25 select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOmGeOczDmNOr73ivLOhWZDRDrZcJ6IgOw5A9d_uzCQxvtlbGyBqgfHElxlruFC9Khr5Ghz8bcKlGDZjpencB_coXyS7x0ZS2-vPV7DSlpu0uCGeBRvDyXF_AqpvygdSngYxcjcAr0mtQ9NqGBHZt9F_IAxK9d50ldDpSKon7MGfFaFz8Vv2MxPHuzfNX9Ba5o9l5FVtiPnC9t7ZKWjULNLTuXdpTom-vToTwkQhtpzbxL8hMchvlqpcZuXd1HRYlS5NZNotE9jMjf"
            alt="Map coordinates"
          />
        </div>
      </section>
    </main>
  );
}
