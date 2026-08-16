import React, { useState, useEffect } from 'react';
import { AISettings, AIProvider } from '../types';
import { 
  Bot, 
  Sparkles, 
  Key, 
  ExternalLink, 
  Check, 
  Copy, 
  Eye, 
  EyeOff, 
  Zap, 
  Globe, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Cpu, 
  BookOpen, 
  Layers, 
  Flame, 
  Gift, 
  DollarSign, 
  ShieldCheck,
  RefreshCw,
  Info
} from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings?: AISettings;
  initialSettings?: AISettings;
  onSaveSettings: (settings: AISettings) => void;
}

// Preset popular models for OpenRouter with category and pricing notes
const OPENROUTER_POPULAR_MODELS = [
  {
    id: 'deepseek/deepseek-chat',
    name: 'DeepSeek V3',
    desc: 'بسیار هوشمند، عالی در درک زبان فارسی و فوق‌العاده ارزان',
    badge: 'پیشنهادی 🔥',
    color: 'emerald',
    isFree: false,
  },
  {
    id: 'deepseek/deepseek-r1',
    name: 'DeepSeek R1',
    desc: 'مدل تفکر عمیق و تحلیلی برای تولید سناریوهای خلاقانه',
    badge: 'استدلال عمیق 🧠',
    color: 'purple',
    isFree: false,
  },
  {
    id: 'anthropic/claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    desc: 'بهترین نگارش و کپی‌رایتینگ در جهان با لحن بسیار طبیعی',
    badge: 'بالاترین کیفیت 👑',
    color: 'amber',
    isFree: false,
  },
  {
    id: 'anthropic/claude-3.5-haiku',
    name: 'Claude 3.5 Haiku',
    desc: 'پاسخ‌دهی فوق سریع و هزینه بسیار پایین',
    badge: 'سریع ⚡',
    color: 'cyan',
    isFree: false,
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct',
    name: 'Llama 3.3 70B',
    desc: 'غول متن‌باز شرکت متا با قدرت تحلیلی بالا',
    badge: 'متن‌باز Meta 🦙',
    color: 'blue',
    isFree: false,
  },
  {
    id: 'openai/gpt-4o-mini',
    name: 'GPT-4o Mini',
    desc: 'مدل اقتصادی و پرسرعت OpenAI مناسب اسلایدهای سریع',
    badge: 'اقتصادی 💡',
    color: 'green',
    isFree: false,
  },
  {
    id: 'openai/gpt-4o',
    name: 'GPT-4o (Omni)',
    desc: 'پرچمدار جامع OpenAI با درک چندمنظوره عالی',
    badge: 'پرچمدار OpenAI',
    color: 'emerald',
    isFree: false,
  },
  {
    id: 'google/gemini-2.5-flash',
    name: 'Gemini 2.5 Flash (OR)',
    desc: 'سرعت و توانایی بالا از طریق اوپن‌روتر',
    badge: 'Google',
    color: 'indigo',
    isFree: false,
  },
  {
    id: 'google/gemini-2.0-flash-exp:free',
    name: 'Gemini 2.0 Flash Free',
    desc: 'مدل رایگان و بدون هزینه در OpenRouter',
    badge: '۱۰۰٪ رایگان 🎁',
    color: 'pink',
    isFree: true,
  },
  {
    id: 'qwen/qwen-2.5-72b-instruct',
    name: 'Qwen 2.5 72B',
    desc: 'پشتیبانی فوق‌العاده از نگارش ادبی و تجاری زبان فارسی',
    badge: 'عالی برای فارسی 🇮🇷',
    color: 'teal',
    isFree: false,
  },
  {
    id: 'mistralai/mistral-large',
    name: 'Mistral Large',
    desc: 'مدل پرچمدار اروپایی با دقت نگارشی بسیار بالا',
    badge: 'Mistral AI',
    color: 'orange',
    isFree: false,
  },
];

const GEMINI_POPULAR_MODELS = [
  {
    id: 'gemini-3.7-flash',
    name: 'Gemini 3.7 Flash',
    desc: 'جدیدترین و پیشرفته‌ترین پرچمدار سریع گوگل با تفکر ترکیبی',
    badge: 'پیشنهادی ⚡',
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    desc: 'هوشمند و سریع برای تولید محتوای پرحجم با سهمیه بالا',
    badge: 'پایدار',
  },
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    desc: 'بالاترین قدرت استدلال برای موضوعات تخصصی و تحلیلی',
    badge: 'تخصصی',
  },
  {
    id: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    desc: 'مدل فوق سریع استاندارد گوگل',
    badge: 'سریع',
  },
];

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
  currentSettings,
  initialSettings,
  onSaveSettings,
}) => {
  const activeSettings = currentSettings || initialSettings || {
    provider: 'gemini',
    geminiModel: 'gemini-3.7-flash',
    openrouterModel: 'deepseek/deepseek-chat',
  };

  const [activeTab, setActiveTab] = useState<'config' | 'guide'>('config');
  const [guideProvider, setGuideProvider] = useState<AIProvider>('openrouter');
  
  const [provider, setProvider] = useState<AIProvider>(activeSettings?.provider || 'gemini');
  const [openrouterApiKey, setOpenrouterApiKey] = useState(activeSettings?.openrouterApiKey || '');
  const [openrouterModel, setOpenrouterModel] = useState(activeSettings?.openrouterModel || 'deepseek/deepseek-chat');
  const [geminiApiKey, setGeminiApiKey] = useState(activeSettings?.geminiApiKey || '');
  const [geminiModel, setGeminiModel] = useState(activeSettings?.geminiModel || 'gemini-3.7-flash');

  const [showOpenRouterKey, setShowOpenRouterKey] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string; latencyMs?: number } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const active = currentSettings || initialSettings || {
        provider: 'gemini',
        geminiModel: 'gemini-3.7-flash',
        openrouterModel: 'deepseek/deepseek-chat',
      };
      setProvider(active.provider || 'gemini');
      setOpenrouterApiKey(active.openrouterApiKey || '');
      setOpenrouterModel(active.openrouterModel || 'deepseek/deepseek-chat');
      setGeminiApiKey(active.geminiApiKey || '');
      setGeminiModel(active.geminiModel || 'gemini-3.7-flash');
      setTestResult(null);
    }
  }, [isOpen, currentSettings, initialSettings]);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    try {
      setIsTesting(true);
      setTestResult(null);

      const payload: AISettings = {
        provider,
        openrouterApiKey: openrouterApiKey.trim() || undefined,
        openrouterModel: openrouterModel.trim() || undefined,
        geminiApiKey: geminiApiKey.trim() || undefined,
        geminiModel: geminiModel.trim() || undefined,
      };

      const res = await fetch('/api/ai/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'خطا در برقراری ارتباط با مدل');
      }

      setTestResult({
        success: true,
        message: data.message || `اتصال به ${data.provider} با مدل ${data.model} موفقیت‌آمیز بود.`,
        latencyMs: data.latencyMs,
      });
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'خطا در تست اتصال. لطفاً کلید و نام مدل را بررسی کنید.',
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const updated: AISettings = {
        provider,
        openrouterApiKey: openrouterApiKey.trim(),
        openrouterModel: openrouterModel.trim(),
        geminiApiKey: geminiApiKey.trim(),
        geminiModel: geminiModel.trim(),
      };

      // Save to server NeDB database
      await fetch('/api/ai-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });

      onSaveSettings(updated);
      onClose();
    } catch (err) {
      console.error('Error saving AI settings:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-5 sm:p-6 space-y-5 shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100 flex items-center gap-2">
                <span>تنظیمات و راهنمای هوش مصنوعی</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono font-bold border border-indigo-500/30">
                  OpenRouter & Gemini
                </span>
              </h2>
              <p className="text-xs text-slate-400">امکان استفاده از کلید اختصاصی OpenRouter، مدل‌های دلخواه و گوگل جمینای</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation (Settings vs Guide) */}
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-2xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('config')}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'config'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>تنظیمات اتصال و انتخاب مدل</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>راهنمای دریافت رایگان API Key</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto space-y-5 pr-1 flex-1">
          {activeTab === 'config' ? (
            <>
              {/* 1. Select Provider */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>سرویس‌دهنده هوش مصنوعی (AI Provider):</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* OpenRouter Option */}
                  <button
                    type="button"
                    onClick={() => setProvider('openrouter')}
                    className={`p-3.5 rounded-2xl border text-right transition-all cursor-pointer relative ${
                      provider === 'openrouter'
                        ? 'bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/40 text-slate-100 shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold font-mono">
                          OR
                        </div>
                        <span className="text-xs font-extrabold">OpenRouter AI</span>
                      </div>
                      {provider === 'openrouter' && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500 text-white font-bold">
                          فعال
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      دسترسی به بیش از ۲۰۰ مدل برتر دنیا: Claude 3.5، DeepSeek V3/R1، Llama 3.3 و GPT-4o با API Key شما
                    </p>
                  </button>

                  {/* Google Gemini Option */}
                  <button
                    type="button"
                    onClick={() => setProvider('gemini')}
                    className={`p-3.5 rounded-2xl border text-right transition-all cursor-pointer relative ${
                      provider === 'gemini'
                        ? 'bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/40 text-slate-100 shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center text-xs font-bold font-mono">
                          ⚡
                        </div>
                        <span className="text-xs font-extrabold">Google Gemini</span>
                      </div>
                      {provider === 'gemini' && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500 text-white font-bold">
                          فعال
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      پرچمدار پرسرعت و رسمی گوگل (Gemini 3.7 / 2.5 Flash) با سهمیه بالا و عملکرد بهینه‌سازی‌شده
                    </p>
                  </button>
                </div>
              </div>

              {/* 2. OpenRouter Specific Settings */}
              {provider === 'openrouter' && (
                <div className="space-y-4 p-4 rounded-2xl bg-slate-950/80 border border-indigo-900/40 space-y-4">
                  {/* API Key Input */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Key className="w-3.5 h-3.5 text-indigo-400" />
                        <span>کلید API OpenRouter (OpenRouter API Key): <span className="text-rose-400">*</span></span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('guide');
                          setGuideProvider('openrouter');
                        }}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3 h-3" />
                        <span>راهنمای دریافت کلید</span>
                      </button>
                    </div>

                    <div className="relative">
                      <input
                        type={showOpenRouterKey ? 'text' : 'password'}
                        value={openrouterApiKey}
                        onChange={(e) => setOpenrouterApiKey(e.target.value)}
                        placeholder="sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowOpenRouterKey(!showOpenRouterKey)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer p-1"
                        title={showOpenRouterKey ? 'مخفی کردن' : 'نمایش کلید'}
                      >
                        {showOpenRouterKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>کلید شما امن ذخیره می‌شود و فقط برای ارسال درخواست‌های تولید اسلاید استفاده می‌گردد.</span>
                    </p>
                  </div>

                  {/* Model ID Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                        <span>انتخاب یا ورود آیدی مدل دلخواه (Model ID):</span>
                      </span>
                      <span className="text-[11px] font-mono text-indigo-400">{openrouterModel}</span>
                    </label>

                    {/* Custom Model Input */}
                    <input
                      type="text"
                      value={openrouterModel}
                      onChange={(e) => setOpenrouterModel(e.target.value)}
                      placeholder="مثال: deepseek/deepseek-chat یا anthropic/claude-3.5-sonnet"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />

                    {/* Preset Popular Model Chips */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] text-slate-400 font-bold block">مدل‌های محبوب و تست‌شده برای این کار:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                        {OPENROUTER_POPULAR_MODELS.map((m) => {
                          const isSelected = openrouterModel === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setOpenrouterModel(m.id)}
                              className={`p-2 rounded-xl border text-right transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-indigo-950/80 border-indigo-500 ring-1 ring-indigo-500/50 text-indigo-200'
                                  : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold truncate">{m.name}</span>
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-mono">
                                  {m.badge}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-slate-400 block truncate mt-0.5">
                                {m.id}
                              </span>
                              <span className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                                {m.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. Google Gemini Specific Settings */}
              {provider === 'gemini' && (
                <div className="space-y-4 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
                  {/* Gemini API Key */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Key className="w-3.5 h-3.5 text-indigo-400" />
                        <span>کلید Google Gemini API (اختیاری):</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('guide');
                          setGuideProvider('gemini');
                        }}
                        className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3 h-3" />
                        <span>راهنمای دریافت رایگان</span>
                      </button>
                    </div>

                    <div className="relative">
                      <input
                        type={showGeminiKey ? 'text' : 'password'}
                        value={geminiApiKey}
                        onChange={(e) => setGeminiApiKey(e.target.value)}
                        placeholder="AIzaSy... (در صورت خالی بودن، از کلید سرور استفاده می‌شود)"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowGeminiKey(!showGeminiKey)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer p-1"
                      >
                        {showGeminiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      می‌توانید کلید رایگان خود را از Google AI Studio بگذارید تا سهمیه اختصاصی و بدون محدودیت داشته باشید.
                    </p>
                  </div>

                  {/* Gemini Model Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-indigo-400" />
                      <span>مدل انتخابی گوگل جمینای:</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {GEMINI_POPULAR_MODELS.map((m) => {
                        const isSelected = geminiModel === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setGeminiModel(m.id)}
                            className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-950/80 border-indigo-500 ring-1 ring-indigo-500/50 text-indigo-200'
                                : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold">{m.name}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-mono">
                                {m.badge}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1">{m.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Test Result Alert if any */}
              {testResult && (
                <div
                  className={`p-3.5 rounded-2xl border flex items-start gap-2.5 ${
                    testResult.success
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs space-y-0.5 flex-1">
                    <p className="font-bold">{testResult.message}</p>
                    {testResult.latencyMs && (
                      <p className="text-[10px] opacity-80 font-mono">
                        زمان پاسخ‌دهی (Latency): {testResult.latencyMs} میلی‌ثانیه
                      </p>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* ========================================================================= */
            /* TAB 2: STEP-BY-STEP API KEY GUIDE (OPENROUTER & GEMINI) */
            /* ========================================================================= */
            <div className="space-y-5">
              {/* Provider Sub-Tab */}
              <div className="flex gap-2 border-b border-slate-800 pb-3">
                <button
                  type="button"
                  onClick={() => setGuideProvider('openrouter')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all ${
                    guideProvider === 'openrouter'
                      ? 'bg-purple-600/30 border border-purple-500 text-purple-200'
                      : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>راهنمای OpenRouter (بیش از ۲۰۰ مدل)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGuideProvider('gemini')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all ${
                    guideProvider === 'gemini'
                      ? 'bg-blue-600/30 border border-blue-500 text-blue-200'
                      : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>راهنمای Google Gemini (کاملاً رایگان)</span>
                </button>
              </div>

              {guideProvider === 'openrouter' ? (
                /* OPENROUTER GUIDE */
                <div className="space-y-4">
                  <div className="p-3 bg-purple-950/30 border border-purple-800/40 rounded-2xl flex items-start gap-3">
                    <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-purple-200 leading-relaxed">
                      <strong>اوپن‌روتر (OpenRouter)</strong> یک پلتفرم جامع است که با ساخت یک کلید واحد، امکان دسترسی به هوش مصنوعی‌های کلود (Claude 3.5)، دیپ‌سیک (DeepSeek V3/R1)، چت‌جی‌پی‌تی (GPT-4o)، لاما (Llama 3.3) و مدل‌های رایگان را به شما می‌دهد.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-slate-200">مراحل دریافت کلید OpenRouter API:</h4>

                    {/* Step 1 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold text-xs shrink-0 border border-purple-500/40">
                        ۱
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">ورود و ساخت حساب کاربری:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          وارد سایت <span className="font-mono text-purple-300">openrouter.ai</span> شوید و با اکانت گوگل یا گیت‌هاب ورود کنید.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <a
                            href="https://openrouter.ai"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-[11px] font-bold border border-purple-500/30 transition-colors"
                          >
                            <span>ورود به OpenRouter</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold text-xs shrink-0 border border-purple-500/40">
                        ۲
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">رفتن به بخش Keys و ایجاد کلید جدید:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          به منوی <span className="font-mono text-purple-300">openrouter.ai/keys</span> رفته و روی دکمه آبی رنگ <strong>Create Key</strong> کلیک کنید.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <a
                            href="https://openrouter.ai/keys"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-[11px] font-bold border border-purple-500/30 transition-colors"
                          >
                            <span>صفحه دریافت کلید (openrouter.ai/keys)</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold text-xs shrink-0 border border-purple-500/40">
                        ۳
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">کپی و استفاده در این برنامه:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          کلیدی که با <code className="font-mono text-purple-300 bg-purple-950/60 px-1 py-0.5 rounded">sk-or-v1-...</code> شروع می‌شود را کپی کرده و در فیلد کلید API بالا جای‌گذاری نمایید.
                        </p>
                      </div>
                    </div>

                    {/* Step 4: Free Models & Pricing Note */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-600/30 text-emerald-300 flex items-center justify-center font-bold text-xs shrink-0 border border-emerald-500/40">
                        🎁
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-emerald-300">استفاده از مدل‌های کاملاً رایگان (Free Tier):</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          شما می‌توانید بدون شارژ حساب از مدل‌هایی که پسوند <code className="text-emerald-400 font-mono">:free</code> دارند (مانند <code className="text-emerald-400 font-mono">google/gemini-2.0-flash-exp:free</code>) استفاده کنید. همچنین مدل‌هایی مانند <code className="text-emerald-400 font-mono">deepseek/deepseek-chat</code> با هزینه‌ای ناچیز (کمتر از چند هزارم دلار برای چندین پست اسلایدی کامل) کار می‌کنند.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* GOOGLE GEMINI GUIDE */
                <div className="space-y-4">
                  <div className="p-3 bg-blue-950/30 border border-blue-800/40 rounded-2xl flex items-start gap-3">
                    <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-200 leading-relaxed">
                      <strong>Google AI Studio</strong> به شما امکان ساخت کلید اختصاصی و ۱۰۰٪ رایگان بدون نیاز به کارت بانکی یا پرداخت ارزی را می‌دهد تا بتوانید روزانه هزاران درخواست را با پرچمداران Gemini 3.7 و 2.5 Flash تولید کنید.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-slate-200">مراحل دریافت کلید کاملاً رایگان Google Gemini:</h4>

                    {/* Step 1 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold text-xs shrink-0 border border-blue-500/40">
                        ۱
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">ورود به کنسول هوش مصنوعی گوگل:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          با حساب جیمیل خود وارد سایت رسمی Google AI Studio شوید:
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <a
                            href="https://aistudio.google.com/app/apikey"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 text-[11px] font-bold border border-blue-500/30 transition-colors"
                          >
                            <span>ورود به aistudio.google.com/app/apikey</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold text-xs shrink-0 border border-blue-500/40">
                        ۲
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">ساخت کلید با یک کلیک:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          روی دکمه آبی رنگ <strong>Create API key</strong> کلیک کنید و گزینه <strong>Create API key in new project</strong> را انتخاب کنید.
                        </p>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold text-xs shrink-0 border border-blue-500/40">
                        ۳
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs font-bold text-slate-100">کپی کلید ایجاد شده:</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          کلید تولید شده که با <code className="font-mono text-blue-300 bg-blue-950/60 px-1 py-0.5 rounded">AIzaSy...</code> شروع می‌شود را کپی کرده و در فیلد تنظیمات قرار دهید.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800 shrink-0 gap-3">
          <div className="flex items-center gap-2">
            {activeTab === 'config' && (
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={isTesting}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isTesting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>در حال آزمایش اتصال...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
                    <span>تست اتصال زنده</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer transition-colors"
            >
              انصراف
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال ذخیره...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>ذخیره و اعمال تنظیمات</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
