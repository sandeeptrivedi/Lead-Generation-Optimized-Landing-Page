import React, { useState } from 'react';
import { AuditFormData, FormStatus } from '../types';
import { generateAuditTeaser } from '../services/geminiService';
import { Zap, CheckCircle, AlertTriangle } from './Icons';

export const AuditForm: React.FC = () => {
  const [formData, setFormData] = useState<AuditFormData>({
    name: '',
    email: '',
    businessName: '',
    websiteUrl: '',
    phone: ''
  });

  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [result, setResult] = useState<{ summary: string; tips: string[] } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(FormStatus.LOADING);

    try {
      // --- NOTIFICATION LOGIC ---
      // Targets: anton@boostedlab.com, sndptrvd@gmail.com
      // WhatsApp: 9716193848
      // NOTE: In a real production environment, this would call a backend endpoint.
      
      const recipientEmails = ['anton@boostedlab.com', 'sndptrvd@gmail.com'];
      const whatsappNumber = '9716193848';

      const emailSubject = `New SEO Audit Request: ${formData.businessName}`;
      const emailBody = `
        Name: ${formData.name}
        Business: ${formData.businessName}
        URL: ${formData.websiteUrl}
        Email: ${formData.email}
        Phone: ${formData.phone}
      `;

      console.group('🚀 NEW LEAD SUBMISSION');
      console.log('📧 Sending Emails to:', recipientEmails.join(', '));
      console.log('📱 Sending WhatsApp Log to:', whatsappNumber);
      console.log('--------------------------------');
      console.log('Subject:', emailSubject);
      console.log('Body:', emailBody);
      console.groupEnd();
      
      // Simulate network latency for email service
      await new Promise(resolve => setTimeout(resolve, 800));

      const aiResult = await generateAuditTeaser(formData.businessName, formData.websiteUrl);
      setResult(aiResult);
      setStatus(FormStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(FormStatus.ERROR);
    }
  };

  if (status === FormStatus.SUCCESS && result) {
    return (
      <div className="bg-white border-2 border-emerald-500 rounded-2xl p-8 shadow-2xl animate-fade-in text-brand-black">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-100 rounded-full">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-slate-900">Audit Request Received</h3>
            <p className="text-emerald-700 font-medium">Notifications sent to our team.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Preliminary AI Insight</h4>
            <p className="text-slate-700">{result.summary}</p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-3">3 Immediate Focus Areas for {formData.businessName}:</h4>
            <ul className="space-y-3">
              {result.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-600">
                  <AlertTriangle className="w-5 h-5 text-boosted-red shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-500 text-center mb-2">
              A senior strategist has been notified at <span className="font-mono text-slate-600">anton@boostedlab.com</span>. We will email your full manual audit to <span className="text-brand-black font-bold">{formData.email}</span> within 24 hours.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-boosted-red to-orange-600 rounded-2xl blur opacity-0 group-hover:opacity-10 transition duration-1000"></div>
      
      <div className="relative">
        <div className="mb-6 text-center">
          <h3 className="text-2xl font-display font-bold text-slate-900 uppercase tracking-wide">
            Get Your Free DFW Auto SEO Audit
          </h3>
          <p className="text-slate-500 mt-2 text-sm">
            Stop guessing. See exactly why you're losing leads.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
            <input
              id="name"
              required
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-boosted-red focus:border-transparent outline-none transition placeholder-slate-400"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label htmlFor="businessName" className="block text-xs font-semibold text-slate-500 uppercase mb-1">Business Name</label>
            <input
              id="businessName"
              required
              name="businessName"
              type="text"
              autoComplete="organization"
              value={formData.businessName}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-boosted-red focus:border-transparent outline-none transition placeholder-slate-400"
              placeholder="DFW Performance & Tuning"
            />
          </div>

          <div>
            <label htmlFor="websiteUrl" className="block text-xs font-semibold text-slate-500 uppercase mb-1">Website URL</label>
            <input
              id="websiteUrl"
              required
              name="websiteUrl"
              type="url"
              autoComplete="url"
              value={formData.websiteUrl}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-boosted-red focus:border-transparent outline-none transition placeholder-slate-400"
              placeholder="https://yourshop.com"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-500 uppercase mb-1">Work Email</label>
              <input
                id="email"
                required
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-boosted-red focus:border-transparent outline-none transition placeholder-slate-400"
                placeholder="john@shop.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone</label>
              <input
                id="phone"
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-boosted-red focus:border-transparent outline-none transition placeholder-slate-400"
                placeholder="(214) 555-0123"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === FormStatus.LOADING}
            className={`w-full bg-boosted-red hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-lg shadow-red-500/20 ${status === FormStatus.LOADING ? 'opacity-70 cursor-wait' : ''}`}
          >
            {status === FormStatus.LOADING ? (
              <>Analyzing Footprint...</>
            ) : (
              <>
                <Zap className="w-5 h-5 fill-current" />
                Show Me My Missed Revenue
              </>
            )}
          </button>
          
          <p className="text-xs text-slate-400 text-center mt-3">
            100% Free. No Obligation. 
          </p>
        </form>
      </div>
    );
  };
