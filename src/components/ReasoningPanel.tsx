import { Brain, CheckCircle } from 'lucide-react';
import { Patient, Hospital } from '@/data/mockData';

interface ReasoningPanelProps {
  patient: Patient | null;
  hospitals: Hospital[];
  onClose: () => void;
}

export default function ReasoningPanel({ patient, hospitals, onClose }: ReasoningPanelProps) {
  if (!patient || !patient.decisionTrace) return null;

  const trace = patient.decisionTrace;
  const assignedHosp = hospitals.find(h => h.id === patient.assignedHospital);

  const factorItems = [
    { key: 'capScore', label: 'Bed Capacity', color: 'bg-emerald-500 text-emerald-400', desc: 'Real-time bed availability in target wards' },
    { key: 'distScore', label: 'Proximity', color: 'bg-blue-500 text-blue-400', desc: 'Haversine distance from incident site' },
    { key: 'loadScore', label: 'Load Balancing', color: 'bg-indigo-500 text-indigo-400', desc: 'Even hospital distribution to prevent network saturation' },
    { key: 'resScore', label: 'Resource Match', color: 'bg-amber-500 text-amber-400', desc: 'Critical supply availability (Oxygen, Ventilators)' },
    { key: 'specScore', label: 'Specialty Match', color: 'bg-rose-500 text-rose-400', desc: 'Hospital specialty level alignment with patient condition' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-card border border-border shadow-2xl rounded-2xl w-full max-w-md mx-4 overflow-hidden flex flex-col animate-scale-in">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            AI Decision Trace
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">✕</button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh] scrollbar-thin">
          <div className="p-4 bg-secondary/50 border rounded-xl space-y-1">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Assigned Facility</p>
            <p className="text-lg font-bold text-foreground">{assignedHosp?.name || 'Unassigned'}</p>
            <div className="flex justify-between items-baseline pt-2 mt-2 border-t border-border/50">
              <span className="text-xs text-muted-foreground">Match Confidence Score:</span>
              <span className="text-2xl font-black text-primary">{(trace.totalScore * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Allocation Factor Breakdown</h4>
            <div className="space-y-4">
              {factorItems.map(f => {
                const val = (trace.factors as any)[f.key] ?? 0;
                return (
                  <div key={f.key} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{f.label}</span>
                      <span className="font-mono font-bold">{(val * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${f.color.split(' ')[0]} transition-all duration-500`} style={{ width: `${val * 100}%` }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-normal">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl flex items-start gap-2.5">
            <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-normal">
              AI routing optimization uses Weighted Multi-Criteria Decision Analysis (MCDA). This balance ensures patients are sent to the nearest capable facility without overwhelming hospital resources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
