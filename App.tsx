
import React, { useState, useCallback, useMemo } from 'react';
import { DECISION_TREE } from './constants';
import { DecisionNode } from './types';

const App: React.FC = () => {
  const [currentId, setCurrentId] = useState<string>('START');
  const [history, setHistory] = useState<string[]>([]);

  const currentNode = useMemo(() => DECISION_TREE[currentId], [currentId]);

  const handleSelect = useCallback((nextId: string) => {
    setHistory(prev => [...prev, currentId]);
    setCurrentId(nextId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentId]);

  const handleBack = useCallback(() => {
    if (history.length === 0) return;
    const lastId = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setCurrentId(lastId);
  }, [history]);

  const handleReset = useCallback(() => {
    setHistory([]);
    setCurrentId('START');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 md:py-16">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
            專業決策工具
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">
            🌳 企業貸款資格判定
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed">
            根據青創貸款規定、銀行 5P 原則與融資實務彙整，<br className="hidden md:block"/>
            助您快速鎖定適合的融資管道。
          </p>
        </header>

        {/* Progress Bar (Simple) */}
        <div className="w-full bg-slate-200 h-1.5 rounded-full mb-8 overflow-hidden">
            <div 
                className="bg-blue-600 h-full transition-all duration-500 ease-out" 
                style={{ width: `${Math.min((history.length + 1) * 10, 100)}%` }}
            />
        </div>

        {/* Decision Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-6 md:p-10 transition-all">
          
          {/* Question / Step Section */}
          {currentNode.type === 'QUESTION' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <span className="text-blue-500 font-bold tracking-widest text-sm uppercase">
                  {currentNode.title}
                </span>
                <h2 className="text-2xl font-bold text-slate-800 leading-snug">
                  {currentNode.question}
                </h2>
              </div>

              <div className="grid gap-4">
                {currentNode.options?.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(option.nextId)}
                    className="w-full text-left px-6 py-5 rounded-xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all group flex justify-between items-center"
                  >
                    <span className="text-lg font-medium text-slate-700 group-hover:text-blue-700">
                      {option.label}
                    </span>
                    <span className="text-slate-300 group-hover:text-blue-500 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Result Section */}
          {currentNode.type === 'RESULT' && currentNode.result && (
            <div className="animate-in zoom-in-95 duration-500">
              <div className={`p-4 rounded-xl mb-6 flex items-center gap-3 ${
                currentNode.result.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700' :
                currentNode.result.status === 'WARNING' ? 'bg-amber-50 text-amber-700' :
                'bg-rose-50 text-rose-700'
              }`}>
                {currentNode.result.status === 'SUCCESS' ? (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                ) : (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                )}
                <h2 className="text-2xl font-bold tracking-tight">{currentNode.result.title}</h2>
              </div>

              <div className="space-y-6">
                <p className="text-slate-600 text-lg leading-relaxed">
                  {currentNode.result.content}
                </p>

                {currentNode.result.tips && (
                  <div className="bg-slate-50 border-l-4 border-slate-300 p-4 italic text-slate-500">
                    💡 專業建議：{currentNode.result.tips}
                  </div>
                )}
              </div>

              <div className="mt-10">
                <button
                  onClick={handleReset}
                  className="w-full bg-slate-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
                >
                  重新判定
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex justify-between items-center text-slate-400 font-medium">
          {history.length > 0 && currentNode.type !== 'RESULT' && (
            <button 
              onClick={handleBack}
              className="flex items-center gap-1 hover:text-slate-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              上一題
            </button>
          )}
          <div className="ml-auto text-sm">
            © 2024 企業貸款決策輔助系統
          </div>
        </div>

        {/* Info Disclaimer */}
        <div className="mt-16 p-6 bg-blue-50/50 rounded-xl border border-blue-100/50 text-blue-800/80 text-sm leading-relaxed">
          <h4 className="font-bold mb-2">💡 備註說明：</h4>
          本決策樹僅供參考，實際核貸結果仍以銀行徵信與各政府機關最後公告為準。建議在正式送件前諮詢專業會計師或銀行窗口以獲得最新資訊。
        </div>
      </div>
    </div>
  );
};

export default App;
