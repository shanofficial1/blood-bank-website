import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, AlertCircle, Loader2, Heart } from "lucide-react";
import SearchDropdown from "../components/SearchDropdown.js";
import { donorService, DonorData } from "../services/donorService.js";

const DISTRICTS = [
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

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bloodGroup: "",
    state: "Kerala",
    district: "",
    city: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    
    // Reset error when user starts typing again
    setError(null);

    if (id === "phone") {
      // Limit to numbers only
      const numbersOnly = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, phone: numbersOnly.slice(0, 10) }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleDropdownChange = (field: "bloodGroup" | "district", value: string) => {
    setError(null);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { name, phone, bloodGroup, state, district, city } = formData;

    // Frontend validations
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }
    if (!bloodGroup) {
      setError("Please select your blood group.");
      return;
    }
    if (!district) {
      setError("Please select your district.");
      return;
    }
    if (!city.trim()) {
      setError("Please enter your city / area.");
      return;
    }

    setIsLoading(true);

    try {
      await donorService.registerDonor({
        name: name.trim(),
        phone,
        bloodGroup,
        state,
        district,
        city: city.trim(),
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Registration error:", err);
      if (err.response && err.response.data && err.response.data.error) {
        // Backend duplicate error handling
        setError(err.response.data.error);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-16 px-6 md:px-10 bg-[#f8fafc]" id="register-page-main">
      {isSuccess ? (
        /* Success State View */
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-300" id="success-message">
          <div className="w-16 h-16 bg-red-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100 shadow-inner">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Registration Complete</h2>
          <p className="text-slate-500 font-medium text-sm md:text-base mb-6 leading-relaxed">
            Thank you! Your information has been successfully registered on the Kerala Blood Network.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/find"
              className="w-full bg-primary text-white py-3.5 rounded-full font-bold text-sm hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-red-200 text-center"
            >
              Search Donors
            </Link>
            <Link
              to="/"
              className="w-full bg-slate-100 text-slate-800 py-3.5 rounded-full font-bold text-sm hover:bg-slate-200 transition-all active:scale-95 text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        /* Registration Form Card View */
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden" id="registration-card">
          
          {/* Form Banner Header */}
          <div className="relative h-32 bg-primary flex items-center px-8 text-white select-none">
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
              <div className="grid grid-cols-6 gap-4 transform -rotate-12 scale-150">
                <Heart className="w-16 h-16" />
                <CheckCircle className="w-16 h-16" />
                <Heart className="w-16 h-16" />
                <CheckCircle className="w-16 h-16" />
              </div>
            </div>
            <div className="relative z-10 space-y-1">
              <h1 className="text-2xl md:text-3xl font-black tracking-tight">Become a Hero</h1>
              <p className="text-white/85 text-xs md:text-sm font-medium">Register to save lives in your community.</p>
            </div>
          </div>

          {/* Form */}
          <form className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="md:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full px-4 h-12 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary rounded-xl outline-none transition-all text-sm text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="9876543210"
                className="w-full px-4 h-12 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary rounded-xl outline-none transition-all text-sm text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            {/* Blood Group */}
            <div>
              <SearchDropdown
                label="Blood Group"
                placeholder="Select Group"
                options={BLOOD_GROUPS}
                value={formData.bloodGroup}
                onChange={(val) => handleDropdownChange("bloodGroup", val)}
              />
            </div>

            {/* State (Disabled) */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
                State
              </label>
              <input
                type="text"
                value="Kerala"
                className="w-full px-4 h-12 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-400 cursor-not-allowed"
                readOnly
              />
            </div>

            {/* District */}
            <div>
              <SearchDropdown
                label="District"
                placeholder="Select District"
                options={DISTRICTS}
                value={formData.district}
                onChange={(val) => handleDropdownChange("district", val)}
              />
            </div>

            {/* City / Area */}
            <div className="md:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
                City / Area
              </label>
              <input
                id="city"
                type="text"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="e.g. Kakkanad"
                className="w-full px-4 h-12 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary rounded-xl outline-none transition-all text-sm text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            {/* Error Message Box */}
            {error && (
              <div className="md:col-span-2 p-4 bg-red-50 text-red-800 rounded-xl flex items-center gap-3 border border-red-100 animate-in fade-in duration-200">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="font-semibold text-sm">{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-primary text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-red-200"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Register as Donor</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Terms Footer */}
            <p className="md:col-span-2 text-center text-xs text-slate-400">
              By registering, you agree to receive urgent blood requirement notifications in your area.
            </p>
          </form>
        </div>
      )}
    </main>
  );
}
