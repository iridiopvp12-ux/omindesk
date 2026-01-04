import React from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { Bot, Save, Sparkles, MessageSquare } from 'lucide-react';
import clsx from 'clsx';

export const SettingsPage = () => {
  const { aiSettings, updateAISettings } = useTicketStore();

  const handleSave = () => {
      // In a real app, this might trigger an API call
      // For now, zustand persist handles it automatically
      alert("Configurações salvas com sucesso!");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
             <Bot size={32} className="text-purple-400" />
        </div>
        <div>
             <h1 className="text-2xl font-bold text-slate-100">Configuração da Iara (AI)</h1>
             <p className="text-slate-400">Personalize o comportamento da sua assistente jurídica virtual.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Creativity Slider */}
        <div className="glass-card p-6 rounded-xl">
             <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2">
                     <Sparkles size={18} className="text-indigo-400" />
                     <h3 className="font-semibold text-slate-200">Criatividade</h3>
                 </div>
                 <span className="text-sm font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                     {(aiSettings.creativity * 100).toFixed(0)}%
                 </span>
             </div>
             <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.1"
                value={aiSettings.creativity}
                onChange={(e) => updateAISettings({ creativity: parseFloat(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400"
             />
             <div className="flex justify-between mt-2 text-xs text-slate-500">
                 <span>Conservadora</span>
                 <span>Criativa</span>
             </div>
        </div>

        {/* Response Delay */}
        <div className="glass-card p-6 rounded-xl">
             <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2">
                     <ClockIcon />
                     <h3 className="font-semibold text-slate-200">Tempo de Resposta</h3>
                 </div>
                 <span className="text-sm font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                     {aiSettings.responseDelay}ms
                 </span>
             </div>
             <input 
                type="range" 
                min="0" 
                max="5000" 
                step="100"
                value={aiSettings.responseDelay}
                onChange={(e) => updateAISettings({ responseDelay: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400"
             />
             <p className="mt-3 text-xs text-slate-500">
                 Simula o tempo de "digitação" da IA para parecer mais natural ao cliente.
             </p>
        </div>

        {/* Human Handoff Switch */}
        <div className="glass-card p-6 rounded-xl flex items-center justify-between">
             <div className="max-w-md">
                 <h3 className="font-semibold text-slate-200 mb-1">Human Handoff Automático</h3>
                 <p className="text-sm text-slate-400">
                     Transfere automaticamente para um humano se o cliente mencionar palavras-chave como "URGENTE", "JUIZ" ou "AUDIÊNCIA".
                 </p>
             </div>
             <label className="relative inline-flex items-center cursor-pointer">
                <input 
                    type="checkbox" 
                    checked={aiSettings.humanHandoff}
                    onChange={(e) => updateAISettings({ humanHandoff: e.target.checked })}
                    className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
             </label>
        </div>

        {/* Context Guidelines */}
        <div className="glass-card p-6 rounded-xl">
             <div className="flex items-center gap-2 mb-4">
                 <MessageSquare size={18} className="text-indigo-400" />
                 <h3 className="font-semibold text-slate-200">Diretrizes da Firma (Contexto)</h3>
             </div>
             <textarea 
                value={aiSettings.contextGuidelines}
                onChange={(e) => updateAISettings({ contextGuidelines: e.target.value })}
                className="w-full h-32 bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 resize-none placeholder:text-slate-600"
                placeholder="Insira aqui as instruções de tom de voz, políticas da firma e como a IA deve se comportar..."
             />
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
            <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
                <Save size={18} />
                Salvar Alterações
            </button>
        </div>
      </div>
    </div>
  );
};

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
)
