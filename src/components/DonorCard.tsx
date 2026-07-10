import { Phone, MapPin, MessageCircle } from "lucide-react";
import { DonorData } from "../services/donorService.js";

interface DonorCardProps {
  donor: DonorData;
  key?: any;
}

export default function DonorCard({ donor }: DonorCardProps) {
  // Format phone number for links (strip non-digits, ensure standard prefix)
  const rawDigits = donor.phone.replace(/\D/g, "");
  // If it's a 10 digit number, we can prepend 91 for Indian country code
  const waPhone = rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;

  const handleCall = () => {
    window.location.href = `tel:${rawDigits}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello ${donor.name}, I found your contact on the Kerala Blood Network. We have an urgent requirement for ${donor.bloodGroup} blood group. Are you available to donate?`
    );
    window.open(`https://wa.me/${waPhone}?text=${message}`, "_blank", "referrer");
  };

  return (
    <div 
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg shadow-slate-200/50 hover:scale-[1.01] hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300 flex flex-col justify-between"
      id={`donor-card-${donor._id}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1 pr-2">
          <h3 className="font-bold text-lg text-slate-800 tracking-tight leading-snug">
            {donor.name}
          </h3>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1 opacity-90 mt-1">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">
              {donor.district}, {donor.city}
            </span>
          </p>
        </div>
        
        {/* Blood Group Badge */}
        <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white font-extrabold text-md shadow-md shrink-0 select-none">
          {donor.bloodGroup}
        </div>
      </div>

      {/* Phone indicator */}
      <div className="flex items-center gap-2 mb-6 text-slate-500 font-mono text-xs select-all">
        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span>+91 {donor.phone.slice(0, 5)} {donor.phone.slice(5)}</span>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button
          onClick={handleCall}
          className="flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-black transition-all cursor-pointer active:scale-95 shadow-md shadow-slate-200"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </button>
        <button
          onClick={handleWhatsApp}
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold text-xs hover:opacity-95 transition-all cursor-pointer active:scale-95 shadow-md shadow-green-100"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
