import { Link } from "react-router-dom";
import { Heart, MapPin, Activity, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a] overflow-x-hidden" id="home-page-container">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-block px-3 py-1 bg-red-50 border border-red-100 text-red-700 text-xs font-bold rounded-full uppercase tracking-widest">
              Life-Saving Network
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Every Drop Counts.<br />
              Find Donors in <span className="text-primary font-extrabold">Kerala</span>.
            </h1>
            
            <p className="text-base md:text-lg text-slate-500 max-w-lg leading-relaxed">
              Join our network of verified blood donors across 14 districts. Your small act of kindness can save a neighbor's life during an emergency.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/find"
                className="bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-bold text-center transition-all duration-200 active:scale-95 shadow-lg shadow-red-200 select-none"
              >
                Find Blood Donors
              </Link>
              <Link
                to="/register"
                className="bg-white border border-slate-200 text-slate-800 px-8 py-4 rounded-full font-bold text-center hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 active:scale-95 select-none"
              >
                Become a Donor
              </Link>
            </div>
            
            {/* Social Proof */}
            {/* <div className="flex items-center gap-4 pt-6 border-t border-slate-200 max-w-md">
              <div className="flex -space-x-3">
                <div 
                  className="w-10 h-10 rounded-full border-2 border-white bg-cover bg-center shadow-sm shrink-0" 
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAXlQdNU7xfl0MQCOF6ur6TvHz2RMiTnwO4RNEhk55GjSGbJygle8dCWQ4PTV5geSSFf7zAWVCpfQZugNLDg-gE8b9RSQWQVUCq969KJa7uCcm2_pcpmB8yKZjjvBe4RdWyHxL7oFzV1gY0MrD0x1AmVdmeH8Lm5Dl-pgR-_8C-xRp9IUAfP_kz09FXcAEd1Qg7c0Eb_eWCtiycX57r2zWBYXRdItnPbdKVTwRXHWP5aCXWEm3EMwkff5c7h7o-0n7mQ3GCZqeBewWf')` }}
                />
                <div 
                  className="w-10 h-10 rounded-full border-2 border-white bg-cover bg-center shadow-sm shrink-0" 
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDCTkBLHi3Q6DlbIUDopoJGeHJGSfqYKa2Bxbfc2nY_ErIpjN06L2DgGf5ulqMxM7yMkrLjFv6w0h_jxFHypNc6x3_c2QOFrrOunAsK_TFXqm_V5Z3M-KR576reoitlVWJxY4Rr3LCVqXMuXKUjxaI6BJicZ-zJOvRwQulheSEQjEVFpmpfKclFK4K9i8p82AnG8S0czebh_7-9FYieyFPtADuWB9JyTSh6Li9xuuBM_u26yU4bkDwe5EqP8injfUNK2eHMqiTNXqsL')` }}
                />
                <div 
                  className="w-10 h-10 rounded-full border-2 border-white bg-cover bg-center shadow-sm shrink-0" 
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDxwG7HQmO6LiYfV1KBLkLU111Y54XRIQ6W3YwN5WKMM86ULL_LzaKT75MoysjpCDp4E7LCuwmOpfLkyHOgobnmfnT8SuQkbzdCjkcdyrV5I6mioqoa_l45xqOmUjcUR7v_A7uC80Vo7QegIavAqFscRnK4k1SjKW8PQGvqGaa2X9yxJIMZy0KbkW6dsUDvZ73A09da6_TcJLeRxbghQ7NNgryIezwvn7I8hyMcZIB_JtLVEbCls1Kh41xmOu3ZG-RYpPkbWuEaByDQ')` }}
                />
              </div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Joined by <span className="font-bold text-slate-800">15,000+</span> verified donors across Kerala
              </p>
            </div> */}
          </div>
          
          {/* Hero Right Geometric Box Widget */}
          {/* <div className="flex justify-center items-center lg:col-span-5">
            <div className="w-[400px] max-w-full bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8 flex flex-col justify-center items-center text-center relative z-10">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 shrink-0 shadow-inner">
                <div className="w-10 h-12 bg-primary rounded-b-full rounded-t-sm"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-slate-900 tracking-tight">Ready to Help?</h3>
              <p className="text-slate-400 text-sm mb-6 px-4">It only takes 2 minutes to register your phone number and location.</p>
              <Link
                to="/register"
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition-colors text-center shadow-md block"
              >
                Register as Donor
              </Link>
            </div>
          </div> */}
        </div>
      </section>

      {/* Stats Banner Section */}
      <section className="py-12 bg-white border-y border-slate-200 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* <div className="flex flex-col text-center md:text-left">
            <span className="text-4xl font-black text-slate-900">14k+</span>
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mt-1">Registered Donors</span>
          </div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-4xl font-black text-slate-900">4.8k</span>
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mt-1">Emergencies Solved</span>
          </div> */}
          <div className="flex flex-col text-center md:text-left">
            <span className="text-4xl font-black text-slate-900">14</span>
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mt-1">Districts Active</span>
          </div>
          <div className="flex flex-col text-center md:text-left">
            <span className="text-4xl font-black text-slate-900">24/7</span>
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mt-1">Support Line</span>
          </div>
        </div>
      </section>

      {/* How it Works / Steps Section */}
      <section className="py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              How It Works
            </h2>
            <p className="text-slate-500 font-medium text-sm md:text-base max-w-md mx-auto">
              Three simple steps to make an absolute difference.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="flex flex-col gap-4 relative bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-primary font-extrabold text-lg select-none">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Register as Donor
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Simple 2-minute registration with your blood group, district, and contact details.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col gap-4 relative bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-primary font-extrabold text-lg select-none">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Get Contacted
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Receive direct calls or WhatsApp messages when patients in your nearby hospitals need blood.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col gap-4 relative bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-primary font-extrabold text-lg select-none">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Save a Life
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Visit the medical center, donate comfortably, and help families get through urgent emergencies safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Map Area Section */}
      {/* <section className="py-20 bg-white px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 leading-tight">
              Donors Near You
            </h2>
            <p className="text-slate-500 leading-relaxed text-base">
              Our network spans every single corner of Kerala. From Trivandrum to Kasaragod, a life-saving donor is always within immediate reach.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#f8fafc] rounded-2xl border border-slate-200 shadow-sm">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                <span className="font-semibold text-sm text-slate-800">
                  24 Donors currently online in Ernakulam
                </span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-[#f8fafc] rounded-2xl border border-slate-200 shadow-sm">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                <span className="font-semibold text-sm text-slate-800">
                  18 Donors currently online in Kozhikode
                </span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full h-[350px] rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-200">
            <img 
              className="w-full h-full object-cover select-none" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXw4PxOrTAvLiFF1hbWLiwveSae7qxO40Jfl7PIWcneFn6wFlJlE9CUGhxOP5C5rRtTszMCYufEIEYV1ZuSYyqVLVuqd7yCZLfroj3b9RPDTOCaYiwa3Oh2jluKH81YYITBg2HiuhhSekg6K8H4nrrkCzKu7c6CXQg0JZ4fdKMbNvf177tEibSybCrBxlWZ5S6CR5P46MRAxuv1RxgKlmUy6Zn6JLicKEW4p09SCuLueJBoCyEhHvusyHS1MpiIOk-PjLcsno-OyBR" 
              alt="Stylized Kerala donor density map chart" 
            />
          </div>
        </div>
      </section> */}

      {/* CTA Hero Banner */}
      <section className="py-20 px-6 md:px-10 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto bg-primary rounded-[2rem] p-8 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Be a Hero Today
            </h2>
            <p className="text-base opacity-90 leading-relaxed font-light">
              Your one blood donation can save up to three lives. Join thousands of Malayalis in building a safer, healthier future for everyone.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link
                to="/register"
                className="bg-white text-primary px-8 py-3.5 rounded-full font-bold hover:bg-opacity-90 transition-all duration-200 active:scale-95 shadow-lg"
              >
                Become a Donor
              </Link>
              <Link
                to="/find"
                className="bg-primary-container border border-white/20 text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/10 transition-all duration-200 active:scale-95"
              >
                Find Donors
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
