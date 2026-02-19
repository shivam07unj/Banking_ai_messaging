import Card from './ui/Card';
import Badge from './ui/Badge';
import { Mail, Phone } from 'lucide-react';
import ProgressRing from './ui/ProgressRing';

export default function CustomerProfile({ customer }) {
  if (!customer) return null;

  // Masking helpers
  const maskEmail = (email) => {
    if (!email) return '—';
    const [user, domain] = email.split('@');
    return `${user[0]}*****@${domain}`;
  };

  const maskPhone = (phone) => {
    if (!phone) return '—';
    return `${phone.slice(0, 3)} ***** ${phone.slice(-4)}`;
  };

  return (
    <div className="relative overflow-hidden rounded-2xl p-6 backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl ring-1 ring-black/5 animate-fade-in">
      {/* Decorative gradient blob */}
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/80 to-white/40 border border-white/50 shadow-inner flex items-center justify-center text-3xl font-bold text-primary backdrop-blur-md">
            {customer.avatar}
          </div>
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-white shadow-sm" title="Active"></div>
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left space-y-3">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 tracking-tight">{customer.name}</h3>
            <p className="text-sm text-gray-600 font-medium">Member since {customer.memberSince}</p>
          </div>
          
          {/* Contact Info (Masked + Glassy) */}
          <div className="inline-flex flex-wrap justify-center sm:justify-start gap-3 p-1 rounded-lg bg-white/40 border border-white/40 backdrop-blur-md shadow-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-white/50 transition-colors cursor-help" title="Email (Hidden)">
              <span className="text-lg"><Mail/></span>
              <span className="text-sm font-semibold text-gray-700">{maskEmail(customer.email)}</span>
            </div>
            <div className="w-px h-5 bg-gray-300/50 self-center"></div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-white/50 transition-colors cursor-help" title="Phone (Hidden)">
              <span className="text-lg"><Phone /></span>
              <span className="text-sm font-semibold text-gray-700">{maskPhone(customer.phone)}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <Badge variant="success" className="bg-emerald-100/80 text-emerald-800 border-emerald-200/50 shadow-sm backdrop-blur-sm">
              Risk: {customer.riskCategory}
            </Badge>
            {customer.activeProducts?.map((p) => (
              <Badge key={p} variant="accent" className="bg-indigo-100/80 text-indigo-800 border-indigo-200/50 shadow-sm backdrop-blur-sm">
                {p}
              </Badge>
            ))}
          </div>
        </div>

        {/* Credit Score */}
        <div className="flex flex-col items-center bg-white/40 p-3 rounded-2xl border border-white/50 shadow-sm backdrop-blur-md">
          <ProgressRing value={customer.creditScore} max={customer.maxCreditScore || 900} size={90} strokeWidth={6} />
          <span className="text-xs font-bold text-gray-500 mt-2 uppercase tracking-wide">Credit Score</span>
        </div>
      </div>
    </div>
  );
}
