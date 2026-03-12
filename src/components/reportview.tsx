import React from 'react';
import { processedData } from '../dataschools';
import { Trophy, AlertTriangle, TrendingUp, TrendingDown, Minus, Table2 } from 'lucide-react';

export function ReportView() {
  const sortedSchools = [...processedData].sort((a, b) => b.ieeAtual - a.ieeAtual);
  const topPerformance = sortedSchools.filter(s => s.isAwarded);
  const gapAnalysis = [...processedData]
    .filter(s => !s.isAwarded)
    .map(s => ({ ...s, gap: s.meta2026 - s.ieeAtual }))
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
            <Trophy size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Relatório Final Consolidado</h3>
        </div>
        <p className="text-slate-600 mb-8">
          Análise completa das {processedData.length} escolas da rede municipal de Pindamonhangaba, 
          ordenadas pelo IEE Atual (média das estimativas).
        </p>

        <div className="mb-12">
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Trophy className="text-amber-500" size={20} />
            Destaques Positivos: Escolas Top Performance
          </h4>
          <p className="text-sm text-slate-500 mb-4">
            Escolas que já atingiram ou superaram a Meta de 2026.
            <br/><span className="font-medium text-blue-600">Sugestão de Gráfico (Dashboard):</span> Gráfico de Barras Horizontais (Top 5) ou Cards de Destaque.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topPerformance.map(s => (
              <div key={s.id} className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                <p className="font-bold text-emerald-900 truncate">{s.name}</p>
                <div className="mt-2 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">IEE Atual</p>
                    <p className="text-2xl font-black text-emerald-700">{s.ieeAtual.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">Meta</p>
                    <p className="text-sm font-bold text-emerald-700">{s.meta2026.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
            {topPerformance.length === 0 && (
              <p className="text-slate-500 italic">Nenhuma escola atingiu a meta ainda.</p>
            )}
          </div>
        </div>

        <div className="mb-12">
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="text-rose-500" size={20} />
            Análise de Gap: Maiores Desafios
          </h4>
          <p className="text-sm text-slate-500 mb-4">
            As 5 escolas com a maior distância numérica para alcançar a Meta de 2026.
            <br/><span className="font-medium text-blue-600">Sugestão de Gráfico (Dashboard):</span> Gráfico de Barras de Erro (Gap) ou Gráfico de Cascata (Waterfall).
          </p>
          <div className="space-y-3">
            {gapAnalysis.map((s, i) => (
              <div key={s.id} className="flex items-center justify-between p-4 bg-rose-50 border border-rose-100 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-rose-200 text-rose-700 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-bold text-rose-900">{s.name}</p>
                    <p className="text-xs text-rose-600">Atual: {s.ieeAtual.toFixed(2)} | Meta: {s.meta2026.toFixed(2)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-rose-600 font-medium uppercase tracking-wider">Distância</p>
                  <p className="text-lg font-black text-rose-700">-{s.gap.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Table2 className="text-blue-500" size={20} />
            Ranking Geral
          </h4>
          <p className="text-sm text-slate-500 mb-4">
            Lista completa ordenada pelo IEE Atual.
            <br/><span className="font-medium text-blue-600">Sugestão de Gráfico (Dashboard):</span> Tabela de Dados Interativa com paginação e ordenação.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-y border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Pos</th>
                  <th className="px-4 py-3 font-semibold">Escola</th>
                  <th className="px-4 py-3 font-semibold text-right">IEE Atual</th>
                  <th className="px-4 py-3 font-semibold text-right hidden sm:table-cell">IEE 2024</th>
                  <th className="px-4 py-3 font-semibold text-right hidden sm:table-cell">Meta 2026</th>
                  <th className="px-4 py-3 font-semibold text-center">Evolução</th>
                  <th className="px-4 py-3 font-semibold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedSchools.map((s, i) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-500">{i + 1}º</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{s.name}</td>
                    <td className="px-4 py-3 font-bold text-slate-900 text-right">{s.ieeAtual.toFixed(2)}</td>
                    <td className="px-4 py-3 text-slate-500 text-right hidden sm:table-cell">{s.iee2024.toFixed(2)}</td>
                    <td className="px-4 py-3 text-slate-500 text-right hidden sm:table-cell">{s.meta2026.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">
                      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        s.evolucao === 'Crescimento' ? 'bg-emerald-100 text-emerald-700' :
                        s.evolucao === 'Queda' ? 'bg-rose-100 text-rose-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {s.evolucao === 'Crescimento' && <TrendingUp size={12} />}
                        {s.evolucao === 'Queda' && <TrendingDown size={12} />}
                        {s.evolucao === 'Estável' && <Minus size={12} />}
                        <span className="hidden sm:inline">{s.evolucao}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                        s.isAwarded ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {s.isAwarded ? '🏆 Premiada' : '⚠️ Não Bateu'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
