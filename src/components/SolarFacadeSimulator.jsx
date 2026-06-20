import React, { useState } from 'react';

export default function SolarFacadeSimulator() {
  const [time, setTime] = useState(12); // Hours (8 to 18, representing 8 AM to 6 PM)

  // Calculate angles and values based on the time of day
  // Center is 12 (noon), where sun is directly overhead (90 deg)
  const sunAngle = ((time - 8) / (18 - 8)) * 180; // 0 to 180 deg
  
  // Tracking panels tilt to face the sun
  // Noon (12) -> Tilt is 0 (flat/vertical facade tracking)
  // Morning (8 AM) -> Tilt is -60 deg
  // Evening (6 PM) -> Tilt is 60 deg
  const panelTilt = (time - 12) * 15; // -60 to 60 deg

  // Energy generation follows a sine curve peaked at noon (12)
  const normalizedHour = (time - 8) / 10; // 0 to 1
  const efficiency = Math.sin(normalizedHour * Math.PI);
  const powerOutput = Math.round(efficiency * 450); // Peak 450W per panel
  
  // Building shading efficiency (kinetic tracking blocks glare)
  // Dynamic panel adjustment maintains optimal shade levels (85% to 98%)
  const shadingPercent = Math.round(85 + (1 - Math.abs(time - 12) / 6) * 13);
  
  // Temperature reduction (heat block)
  const tempReduction = (efficiency * 8.5).toFixed(1); // max 8.5°C reduction

  const timeString = time === 12 
    ? "12:00 PM (Noon)" 
    : time < 12 
      ? `${time}:00 AM` 
      : `${time - 12}:00 PM`;

  return (
    <div style={{
      background: 'var(--darkAccent)',
      borderRadius: '24px',
      padding: '2.5rem',
      color: 'var(--white)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
      maxWidth: '850px',
      margin: '0 auto'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        paddingBottom: '1.5rem',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <span style={{ 
            fontFamily: 'var(--meta-font)', 
            color: 'var(--accent)', 
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            fontWeight: 'var(--font-weight-bold)',
            letterSpacing: '0.05em'
          }}>
            Interactive Demo
          </span>
          <h3 style={{ margin: '0.25rem 0 0 0', fontSize: '1.75rem' }}>Solara Panel Simulator</h3>
        </div>
        <div style={{
          fontFamily: 'var(--heading-font)',
          fontSize: '1.25rem',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--accent)',
          background: 'rgba(96, 236, 217, 0.1)',
          padding: '0.5rem 1.25rem',
          borderRadius: '50px'
        }}>
          {timeString}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '2.5rem',
        alignItems: 'center',
        marginBottom: '2rem'
      }} className="simulator-grid">
        
        {/* Facade SVG Graphic */}
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '16px',
          padding: '1.5rem',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '280px',
          overflow: 'hidden'
        }}>
          {/* Sun Path Arc and Sun */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0 }}>
            {/* Arc path */}
            <path 
              d="M 40,240 A 180,180 0 0,1 360,240" 
              fill="none" 
              stroke="rgba(255,255,255,0.08)" 
              strokeDasharray="5,5" 
              strokeWidth="2"
            />
            {/* Glowing Sun */}
            <g transform={`translate(${200 - 160 * Math.cos((sunAngle * Math.PI) / 180)}, ${240 - 160 * Math.sin((sunAngle * Math.PI) / 180)})`}>
              <circle r="14" fill="#FFE082" filter="drop-shadow(0px 0px 8px #FFD54F)" />
              <line x1="0" y1="-20" x2="0" y2="-25" stroke="#FFE082" strokeWidth="2" />
              <line x1="0" y1="20" x2="0" y2="25" stroke="#FFE082" strokeWidth="2" />
              <line x1="-20" y1="0" x2="-25" y2="0" stroke="#FFE082" strokeWidth="2" />
              <line x1="20" y1="0" x2="25" y2="0" stroke="#FFE082" strokeWidth="2" />
            </g>
          </svg>

          {/* Facade Structure and Moving Panels */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '12px',
            zIndex: 1, 
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)'
          }}>
            {[1, 2, 3].map((panelIdx) => (
              <div 
                key={panelIdx} 
                style={{
                  width: '180px',
                  height: '42px',
                  position: 'relative',
                  perspective: '400px'
                }}
              >
                {/* Panel Frame/Base */}
                <div style={{
                  position: 'absolute',
                  width: '100%',
                  height: '4px',
                  top: '19px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '2px'
                }} />
                
                {/* Rotating Glass solar panel */}
                <div style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(96, 236, 217, 0.15)',
                  border: '2px solid var(--accent)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(96, 236, 217, 0.1)',
                  transform: `rotateY(${panelTilt}deg)`,
                  transition: 'transform 0.25s cubic-bezier(0.1, 0.8, 0.2, 1)',
                  cursor: 'pointer'
                }}>
                  {/* Grid lines simulating photovoltaic cells */}
                  <div style={{
                    width: '90%',
                    height: '80%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, 1fr)',
                    gap: '4px'
                  }}>
                    {Array.from({ length: 6 }).map((_, cellIdx) => (
                      <div key={cellIdx} style={{ 
                        background: 'rgba(255,255,255,0.1)', 
                        borderRadius: '2px',
                        border: '1px solid rgba(96, 236, 217, 0.2)' 
                      }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '15px',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'var(--meta-font)'
          }}>
            KINETIC FACADE ARRAY
          </div>
        </div>

        {/* Real-time Statistics Cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {/* Energy Generated */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            padding: '1.25rem',
            borderLeft: '4px solid var(--accent)'
          }}>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
              Solar PV Generation
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--heading-font)' }}>{powerOutput}</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--accent)' }}>Watts / module</span>
            </div>
          </div>

          {/* Shading Efficacy */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            padding: '1.25rem',
            borderLeft: '4px solid #42A5F5'
          }}>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
              Building Envelope Shading
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--heading-font)' }}>{shadingPercent}%</span>
              <span style={{ fontSize: '0.9rem', color: '#42A5F5' }}>Glare Reduction</span>
            </div>
          </div>

          {/* Temp Reduction */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            padding: '1.25rem',
            borderLeft: '4px solid #FFA726'
          }}>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
              Thermal Load Reduction
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--heading-font)' }}>-{tempReduction}&deg;C</span>
              <span style={{ fontSize: '0.9rem', color: '#FFA726' }}>HVAC Relief</span>
            </div>
          </div>
        </div>

      </div>

      {/* Sun Slider Controls */}
      <div style={{
        marginTop: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.85rem',
          color: 'rgba(255,255,255,0.6)',
          fontFamily: 'var(--meta-font)'
        }}>
          <span>Morning (8:00 AM)</span>
          <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Drag to adjust Sun Angle</span>
          <span>Evening (6:00 PM)</span>
        </div>
        
        <input 
          type="range" 
          min="8" 
          max="18" 
          step="1"
          value={time} 
          onChange={(e) => setTime(parseInt(e.target.value))}
          style={{
            width: '100%',
            height: '6px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.2)',
            outline: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer'
          }}
          className="sun-slider"
        />
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .sun-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          box-shadow: 0 0 10px var(--accent);
          transition: transform 0.1s ease;
        }
        .sun-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        @media (max-width: 600px) {
          .simulator-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}} />

    </div>
  );
}
