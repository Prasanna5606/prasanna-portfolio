import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Cpu,
  Droplets,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Sun,
  Thermometer,
  Waves,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. AI Hydroponic Tomato Farming Simulator Interactive Preview               */
/* -------------------------------------------------------------------------- */
export const HydroponicPreview: React.FC = () => {
  const [ec, setEc] = useState(2.6);
  const [ph, setPh] = useState(6.0);
  const [temp, setTemp] = useState(23.5);
  const [ppfd, setPpfd] = useState(620);

  const metrics = useMemo(() => {
    const ecScore = Math.max(0, 1 - Math.abs(ec - 2.6) * 0.38);
    const phScore = Math.max(0, 1 - Math.abs(ph - 6.0) * 0.65);
    const tempScore = Math.max(0, 1 - Math.abs(temp - 23.5) * 0.11);
    const lightScore = Math.min(1, ppfd / 650);

    const health = Math.round(
      (ecScore * 0.3 + phScore * 0.3 + tempScore * 0.2 + lightScore * 0.2) * 1000
    ) / 10;
    const yieldKg = Math.round(14.8 * Math.pow(health / 100, 1.15) * 100) / 100;

    let recommendation = 'OPTIMAL_STATE: Maintain closed-loop nutrient flow';
    let statusTone: 'emerald' | 'amber' | 'red' = 'emerald';

    if (ph < 5.5) {
      recommendation = 'DOSE_ALKALI: Raise solution pH toward 6.0';
      statusTone = 'amber';
    } else if (ph > 6.5) {
      recommendation = 'DOSE_ACID: Lower pH to prevent Fe/Mn lockout';
      statusTone = 'amber';
    } else if (ec < 2.0) {
      recommendation = 'INJECT_NPK: Boost EC toward 2.6 mS/cm';
      statusTone = 'amber';
    } else if (temp > 28) {
      recommendation = 'ACTIVATE_CHILLER: High canopy heat stress';
      statusTone = 'red';
    }

    // Generate 8-week growth yield curve points
    const weeks = Array.from({ length: 8 }, (_, idx) => {
      const w = idx + 1;
      const curve = Math.pow(w / 8, 1.35) * yieldKg;
      return { week: `W${w}`, val: Number(curve.toFixed(2)) };
    });

    return { health, yieldKg, recommendation, statusTone, weeks };
  }, [ec, ph, temp, ppfd]);

  const maxChartVal = 16;
  const chartW = 320;
  const chartH = 110;
  const points = metrics.weeks
    .map((d, i) => {
      const x = (i / (metrics.weeks.length - 1)) * (chartW - 24) + 12;
      const y = chartH - 14 - (d.val / maxChartVal) * (chartH - 28);
      return `${x},${y}`;
    })
    .join(' ');
  const areaPoints = `12,${chartH - 14} ${points} ${chartW - 12},${chartH - 14}`;

  const resetDefaults = () => {
    setEc(2.6);
    setPh(6.0);
    setTemp(23.5);
    setPpfd(620);
  };

  return (
    <div className="rounded-xl border border-[#21262D] bg-[#090D13] overflow-hidden flex flex-col">
      {/* Preview Header */}
      <div className="px-4 py-3 border-b border-[#21262D] bg-[#161B22]/70 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#3FB950]" />
          <span className="font-mono text-xs font-semibold text-[#E6EDF3]">
            LIVE_SIMULATOR // YIELD_ENGINE
          </span>
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] font-mono text-[10.5px] text-[#8B949E] hover:text-[#E6EDF3] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Optimal Preset</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Output KPI Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
            <div className="font-mono text-[10.5px] text-[#8B949E] uppercase">
              Predicted Yield
            </div>
            <div className="font-mono text-2xl font-bold text-[#3FB950] mt-0.5">
              {metrics.yieldKg.toFixed(2)}{' '}
              <span className="text-xs font-normal text-[#8B949E]">kg/m²</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
            <div className="font-mono text-[10.5px] text-[#8B949E] uppercase">
              Crop Health Index
            </div>
            <div className="font-mono text-2xl font-bold text-[#58A6FF] mt-0.5">
              {metrics.health.toFixed(1)}
              <span className="text-xs font-normal text-[#8B949E]">%</span>
            </div>
          </div>
        </div>

        {/* SVG Cumulative Yield Curve */}
        <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10.5px] text-[#8B949E]">
              8-WEEK HARVEST PROJECTION CURVE
            </span>
            <span className="font-mono text-[10.5px] text-[#3FB950]">
              Max Target: 14.8 kg/m²
            </span>
          </div>
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="w-full h-28 overflow-visible"
            role="img"
            aria-label="Simulated tomato yield curve"
          >
            <defs>
              <linearGradient id="hydroGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3FB950" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3FB950" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {/* Horizontal grid lines */}
            {[25, 55, 85].map((y) => (
              <line
                key={y}
                x1="12"
                y1={y}
                x2={chartW - 12}
                y2={y}
                stroke="#21262D"
                strokeDasharray="3 3"
              />
            ))}
            <polygon points={areaPoints} fill="url(#hydroGrad)" />
            <polyline
              fill="none"
              stroke="#3FB950"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
            {metrics.weeks.map((d, i) => {
              const x = (i / (metrics.weeks.length - 1)) * (chartW - 24) + 12;
              const y = chartH - 14 - (d.val / maxChartVal) * (chartH - 28);
              return (
                <g key={d.week}>
                  <circle cx={x} cy={y} r="3.2" fill="#0D1117" stroke="#3FB950" strokeWidth="2" />
                  <text
                    x={x}
                    y={chartH - 1}
                    textAnchor="middle"
                    fill="#8B949E"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {d.week}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="space-y-3 rounded-lg border border-[#21262D] bg-[#0D1117] p-3.5">
          <div>
            <div className="flex justify-between font-mono text-[11px] mb-1">
              <span className="inline-flex items-center gap-1.5 text-[#C9D1D9]">
                <Droplets className="w-3.5 h-3.5 text-[#58A6FF]" />
                Nutrient EC (mS/cm)
              </span>
              <span className="text-[#3FB950]">{ec.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="4.0"
              step="0.1"
              value={ec}
              onChange={(e) => setEc(parseFloat(e.target.value))}
              className="w-full ide-slider"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-[11px] mb-1">
              <span className="inline-flex items-center gap-1.5 text-[#C9D1D9]">
                <Activity className="w-3.5 h-3.5 text-[#3FB950]" />
                Solution pH
              </span>
              <span className="text-[#3FB950]">{ph.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="4.5"
              max="7.5"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(parseFloat(e.target.value))}
              className="w-full ide-slider"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-[11px] mb-1">
              <span className="inline-flex items-center gap-1.5 text-[#C9D1D9]">
                <Thermometer className="w-3.5 h-3.5 text-[#D29922]" />
                Canopy Temp (°C)
              </span>
              <span className="text-[#3FB950]">{temp.toFixed(1)}°C</span>
            </div>
            <input
              type="range"
              min="16"
              max="33"
              step="0.5"
              value={temp}
              onChange={(e) => setTemp(parseFloat(e.target.value))}
              className="w-full ide-slider"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-[11px] mb-1">
              <span className="inline-flex items-center gap-1.5 text-[#C9D1D9]">
                <Sun className="w-3.5 h-3.5 text-[#E3B341]" />
                Light PPFD (µmol/m²/s)
              </span>
              <span className="text-[#3FB950]">{ppfd}</span>
            </div>
            <input
              type="range"
              min="200"
              max="800"
              step="20"
              value={ppfd}
              onChange={(e) => setPpfd(parseInt(e.target.value, 10))}
              className="w-full ide-slider"
            />
          </div>
        </div>

        {/* AI Actuator Status */}
        <div
          className={`rounded-lg border px-3.5 py-2.5 font-mono text-[11.5px] flex items-center gap-2 ${
            metrics.statusTone === 'emerald'
              ? 'border-[#2EA043]/40 bg-[#2EA043]/10 text-[#3FB950]'
              : metrics.statusTone === 'amber'
              ? 'border-[#D29922]/40 bg-[#D29922]/10 text-[#D29922]'
              : 'border-[#FF7B72]/40 bg-[#FF7B72]/10 text-[#FF7B72]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span className="truncate">{metrics.recommendation}</span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Smart Fall Detection & Emergency Alert System Interactive Preview        */
/* -------------------------------------------------------------------------- */
export const FallDetectPreview: React.FC = () => {
  const [alertMode, setAlertMode] = useState<'monitoring' | 'fall_detected'>('monitoring');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 650);
    return () => clearInterval(timer);
  }, []);

  const gForce =
    alertMode === 'fall_detected'
      ? (3.18 + Math.sin(tick) * 0.06).toFixed(2)
      : (1.02 + Math.sin(tick * 0.8) * 0.07).toFixed(2);
  const tiltDeg =
    alertMode === 'fall_detected' ? (76 + Math.cos(tick) * 2).toFixed(1) : (8.4 + Math.sin(tick) * 1.8).toFixed(1);

  const wavePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 28; i++) {
      const x = (i / 28) * 300;
      let y = 45 + Math.sin((i + tick) * 0.55) * 6;
      if (alertMode === 'fall_detected' && i >= 11 && i <= 16) {
        const spike = i === 13 ? -32 : i === 14 ? 26 : -14;
        y = 45 + spike;
      }
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [tick, alertMode]);

  return (
    <div className="rounded-xl border border-[#21262D] bg-[#090D13] overflow-hidden flex flex-col">
      <div className="px-4 py-3 border-b border-[#21262D] bg-[#161B22]/70 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#D29922]" />
          <span className="font-mono text-xs font-semibold text-[#E6EDF3]">
            ESP32 + MPU6050 // TELEMETRY
          </span>
        </div>

        {/* Pulsing Sensor Status Badge */}
        <span
          className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border font-mono text-[10.5px] ${
            alertMode === 'fall_detected'
              ? 'border-[#FF7B72]/50 bg-[#FF7B72]/15 text-[#FF7B72]'
              : 'border-[#2EA043]/40 bg-[#2EA043]/10 text-[#3FB950]'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`animate-pulse-ring absolute inline-flex h-full w-full rounded-full ${
                alertMode === 'fall_detected' ? 'bg-[#FF7B72]' : 'bg-[#3FB950]'
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                alertMode === 'fall_detected' ? 'bg-[#FF7B72]' : 'bg-[#3FB950]'
              }`}
            />
          </span>
          <span>
            {alertMode === 'fall_detected' ? 'FALL_ALERT_ACTIVE' : 'SENSOR_NOMINAL'}
          </span>
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* Live Telemetry Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
            <div className="font-mono text-[10px] text-[#8B949E]">SVM G-FORCE</div>
            <div
              className={`font-mono text-xl font-bold mt-0.5 ${
                alertMode === 'fall_detected' ? 'text-[#FF7B72]' : 'text-[#3FB950]'
              }`}
            >
              {gForce}g
            </div>
            <div className="font-mono text-[9.5px] text-[#8B949E]">Thresh: 2.75g</div>
          </div>

          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
            <div className="font-mono text-[10px] text-[#8B949E]">TILT ANGLE</div>
            <div
              className={`font-mono text-xl font-bold mt-0.5 ${
                alertMode === 'fall_detected' ? 'text-[#D29922]' : 'text-[#58A6FF]'
              }`}
            >
              {tiltDeg}°
            </div>
            <div className="font-mono text-[9.5px] text-[#8B949E]">Thresh: 62.0°</div>
          </div>

          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
            <div className="font-mono text-[10px] text-[#8B949E]">BUZZER / SMS</div>
            <div
              className={`font-mono text-sm font-bold mt-1.5 ${
                alertMode === 'fall_detected' ? 'text-[#FF7B72]' : 'text-[#8B949E]'
              }`}
            >
              {alertMode === 'fall_detected' ? 'DISPATCHED' : 'STANDBY'}
            </div>
            <div className="font-mono text-[9.5px] text-[#8B949E]">GPIO 26</div>
          </div>
        </div>

        {/* Live IMU Waveform */}
        <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#8B949E]">
              <Waves className="w-3.5 h-3.5 text-[#D29922]" />
              <span>6-AXIS IMU ACCELERATION WAVEFORM (25 Hz)</span>
            </span>
            <span className="font-mono text-[10px] text-[#8B949E]">I2C 0x68</span>
          </div>
          <svg viewBox="0 0 300 90" className="w-full h-24">
            <line x1="0" y1="45" x2="300" y2="45" stroke="#21262D" strokeDasharray="4 4" />
            <path
              d={wavePath}
              fill="none"
              stroke={alertMode === 'fall_detected' ? '#FF7B72' : '#D29922'}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Alert Status Feed */}
        <div
          className={`rounded-lg border p-3 font-mono text-[11.5px] space-y-1.5 ${
            alertMode === 'fall_detected'
              ? 'border-[#FF7B72]/50 bg-[#FF7B72]/10 text-[#FF7B72]'
              : 'border-[#21262D] bg-[#0D1117] text-[#8B949E]'
          }`}
        >
          {alertMode === 'fall_detected' ? (
            <>
              <div className="flex items-center gap-2 font-semibold">
                <BellRing className="w-4 h-4 shrink-0" />
                <span>CRITICAL: Impact &gt; 2.75g &amp; Post-Fall Tilt Detected!</span>
              </div>
              <div className="text-[11px] text-[#E6EDF3]/90">
                → GPIO 26 Buzzer HIGH • Emergency SOS payload queued for caregiver.
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-[#3FB950]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>FSM State: MONITORING — Posture &amp; gait acceleration within normal baseline.</span>
            </div>
          )}
        </div>

        {/* Simulation Trigger Controls */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAlertMode('fall_detected')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer ${
              alertMode === 'fall_detected'
                ? 'bg-[#FF7B72] text-[#0D1117]'
                : 'border border-[#FF7B72]/40 bg-[#FF7B72]/10 text-[#FF7B72] hover:bg-[#FF7B72]/20'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simulate Fall Event</span>
          </button>
          <button
            type="button"
            onClick={() => setAlertMode('monitoring')}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#30363D] bg-[#161B22] hover:bg-[#21262D] font-mono text-xs text-[#E6EDF3] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#3FB950]" />
            <span>Reset Sensor</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. AI-Powered User Activity Monitoring Dashboard Interactive Preview        */
/* -------------------------------------------------------------------------- */
interface LogEvent {
  id: number;
  time: string;
  user: string;
  action: string;
  risk: number;
  severity: 'OK' | 'WARN' | 'CRITICAL';
  flag: string;
}

const SEED_EVENTS: Omit<LogEvent, 'id' | 'time'>[] = [
  { user: 'usr_1042', action: 'GET /api/projects/metrics', risk: 0.11, severity: 'OK', flag: 'BASELINE_MATCH' },
  { user: 'usr_2098', action: 'POST /auth/token/refresh', risk: 0.16, severity: 'OK', flag: 'GEO_CONSISTENT' },
  { user: 'usr_8831', action: 'POST /admin/export_dump', risk: 0.89, severity: 'CRITICAL', flag: 'SENSITIVE_SCOPE_ACCESS' },
  { user: 'usr_4412', action: 'GET /dashboard/telemetry', risk: 0.48, severity: 'WARN', flag: 'BURST_RATE_SPIKE' },
  { user: 'usr_1042', action: 'PATCH /user/preferences', risk: 0.09, severity: 'OK', flag: 'BASELINE_MATCH' },
  { user: 'usr_7710', action: 'LOGIN_ATTEMPT (ASN-4910)', risk: 0.84, severity: 'CRITICAL', flag: 'IMPOSSIBLE_TRAVEL' },
];

function nowStamp() {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export const ActivityMonitorPreview: React.FC = () => {
  const [streaming, setStreaming] = useState(true);
  const [onlyAlerts, setOnlyAlerts] = useState(false);
  const nextIdRef = useRef(5);
  const [events, setEvents] = useState<LogEvent[]>(() =>
    SEED_EVENTS.slice(0, 4)
      .map((e, idx) => ({
        ...e,
        id: 4 - idx,
        time: `14:2${idx}:0${idx + 2}`,
      }))
  );

  useEffect(() => {
    if (!streaming) return;
    const interval = setInterval(() => {
      const template = SEED_EVENTS[Math.floor(Math.random() * SEED_EVENTS.length)];
      const id = nextIdRef.current++;
      setEvents((prev) => [{ ...template, id, time: nowStamp() }, ...prev].slice(0, 12));
    }, 2400);
    return () => clearInterval(interval);
  }, [streaming]);

  const injectAnomaly = () => {
    const id = nextIdRef.current++;
    const injected: LogEvent = {
      id,
      time: nowStamp(),
      user: 'usr_9904',
      action: 'POST /api/keys/rotate_all',
      risk: 0.94,
      severity: 'CRITICAL',
      flag: 'BURST_RATE + SCOPE_ESCALATION',
    };
    setEvents((prev) => [injected, ...prev].slice(0, 12));
  };

  const visibleEvents = onlyAlerts
    ? events.filter((e) => e.severity !== 'OK')
    : events;

  const criticalCount = events.filter((e) => e.severity === 'CRITICAL').length;

  return (
    <div className="rounded-xl border border-[#21262D] bg-[#090D13] overflow-hidden flex flex-col">
      <div className="px-4 py-3 border-b border-[#21262D] bg-[#161B22]/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#58A6FF]" />
          <span className="font-mono text-xs font-semibold text-[#E6EDF3]">
            ANOMALY_FEED // LIVE_TRIAGE
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStreaming((s) => !s)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] font-mono text-[10.5px] text-[#E6EDF3] cursor-pointer"
          >
            {streaming ? (
              <>
                <Pause className="w-3 h-3 text-[#D29922]" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[#3FB950]" />
                <span>Resume</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={injectAnomaly}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#FF7B72]/40 bg-[#FF7B72]/10 hover:bg-[#FF7B72]/20 font-mono text-[10.5px] text-[#FF7B72] cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>Trigger Anomaly</span>
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3.5">
        {/* Top Behavioral Baseline Strip */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-2.5">
            <div className="font-mono text-[10px] text-[#8B949E]">STREAM STATUS</div>
            <div className="font-mono text-xs font-semibold text-[#3FB950] mt-1">
              {streaming ? '● LIVE_INGEST' : '○ PAUSED'}
            </div>
          </div>
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-2.5">
            <div className="font-mono text-[10px] text-[#8B949E]">WINDOW BUFFER</div>
            <div className="font-mono text-xs font-semibold text-[#58A6FF] mt-1">
              {events.length} events
            </div>
          </div>
          <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-2.5">
            <div className="font-mono text-[10px] text-[#8B949E]">CRITICAL FLAGS</div>
            <div className="font-mono text-xs font-semibold text-[#FF7B72] mt-1">
              {criticalCount} flagged
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] text-[#8B949E]">
            SLIDING-WINDOW RISK SCORING (THRESH ≥ 0.72)
          </span>
          <button
            type="button"
            onClick={() => setOnlyAlerts((v) => !v)}
            className={`px-2 py-0.5 rounded border font-mono text-[10.5px] cursor-pointer transition-colors ${
              onlyAlerts
                ? 'border-[#58A6FF]/50 bg-[#58A6FF]/15 text-[#58A6FF]'
                : 'border-[#21262D] bg-[#161B22] text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            {onlyAlerts ? 'Showing: Alerts Only' : 'Filter: Alerts Only'}
          </button>
        </div>

        {/* Live Log Feed */}
        <div className="rounded-lg border border-[#21262D] bg-[#0D1117] divide-y divide-[#21262D]/70 max-h-64 overflow-y-auto">
          {visibleEvents.map((ev) => {
            const sevStyle =
              ev.severity === 'CRITICAL'
                ? 'text-[#FF7B72] bg-[#FF7B72]/10 border-[#FF7B72]/30'
                : ev.severity === 'WARN'
                ? 'text-[#D29922] bg-[#D29922]/10 border-[#D29922]/30'
                : 'text-[#3FB950] bg-[#2EA043]/10 border-[#2EA043]/30';

            return (
              <div
                key={ev.id}
                className="px-3 py-2.5 flex items-start justify-between gap-2 hover:bg-[#161B22]/50 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    <span className="text-[#8B949E]">[{ev.time}]</span>
                    <span className="text-[#58A6FF]">{ev.user}</span>
                    <span className="text-[#E6EDF3] truncate">{ev.action}</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#8B949E]">
                    reason: <span className="text-[#C9D1D9]">{ev.flag}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span
                    className={`font-mono text-[9.5px] px-1.5 py-0.5 rounded border ${sevStyle}`}
                  >
                    {ev.severity}
                  </span>
                  <span className="font-mono text-[10px] text-[#8B949E]">
                    risk: {ev.risk.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
