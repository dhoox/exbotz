import { useState } from 'react';
import { ChevronDown, Sparkles, Zap } from 'lucide-react';
import type { AIModel, IntelligenceMode } from '../App';

interface ModelSelectorProps {
  selectedModel: AIModel;
  intelligenceMode: IntelligenceMode;
  onModelChange: (model: AIModel) => void;
  onModeChange: (mode: IntelligenceMode) => void;
}

const modelInfo: Record<AIModel, { name: string; icon: string; color: string }> = {
  'gpt-4': { name: 'GPT-4', icon: '🤖', color: 'from-green-500 to-emerald-600' },
  'gemini': { name: 'Gemini', icon: '✨', color: 'from-blue-500 to-indigo-600' },
  'claude': { name: 'Claude', icon: '🧠', color: 'from-orange-500 to-red-600' },
  'blackbox': { name: 'Blackbox AI', icon: '⚡', color: 'from-purple-500 to-pink-600' },
};

export function ModelSelector({ 
  selectedModel, 
  intelligenceMode, 
  onModelChange, 
  onModeChange 
}: ModelSelectorProps) {
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showModeDropdown, setShowModeDropdown] = useState(false);

  const currentModel = modelInfo[selectedModel];

  return (
    <div className="flex items-center gap-2">
      {/* Model Selector */}
      <div className="relative">
        <button
          onClick={() => setShowModelDropdown(!showModelDropdown)}
          className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm"
        >
          <span>{currentModel.icon}</span>
          <span className="font-medium">{currentModel.name}</span>
          <ChevronDown className="w-4 h-4" />
        </button>

        {showModelDropdown && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setShowModelDropdown(false)}
            />
            <div className="absolute top-full mt-1 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-20 w-48 overflow-hidden">
              {(Object.keys(modelInfo) as AIModel[]).map((model) => {
                const info = modelInfo[model];
                return (
                  <button
                    key={model}
                    onClick={() => {
                      onModelChange(model);
                      setShowModelDropdown(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                      selectedModel === model ? 'bg-blue-50' : ''
                    }`}
                  >
                    <span className="text-xl">{info.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{info.name}</div>
                    </div>
                    {selectedModel === model && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Intelligence Mode Selector */}
      <div className="relative">
        <button
          onClick={() => setShowModeDropdown(!showModeDropdown)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors text-sm ${
            intelligenceMode === 'smart' 
              ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
          }`}
        >
          {intelligenceMode === 'smart' ? (
            <>
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">Sangat Pintar</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span className="font-medium">Normal</span>
            </>
          )}
          <ChevronDown className="w-4 h-4" />
        </button>

        {showModeDropdown && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setShowModeDropdown(false)}
            />
            <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-20 w-56 overflow-hidden">
              <button
                onClick={() => {
                  onModeChange('smart');
                  setShowModeDropdown(false);
                }}
                className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                  intelligenceMode === 'smart' ? 'bg-purple-50' : ''
                }`}
              >
                <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-sm mb-0.5">Sangat Pintar</div>
                  <div className="text-xs text-gray-600">Respons detail & mendalam</div>
                </div>
                {intelligenceMode === 'smart' && (
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-1.5" />
                )}
              </button>
              <button
                onClick={() => {
                  onModeChange('normal');
                  setShowModeDropdown(false);
                }}
                className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                  intelligenceMode === 'normal' ? 'bg-blue-50' : ''
                }`}
              >
                <Zap className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-sm mb-0.5">Normal</div>
                  <div className="text-xs text-gray-600">Respons cepat & ringkas</div>
                </div>
                {intelligenceMode === 'normal' && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5" />
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
