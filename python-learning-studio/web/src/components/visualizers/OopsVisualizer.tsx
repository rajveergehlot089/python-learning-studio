import { useState } from 'react';
import { motion } from 'framer-motion';

interface CarInstance {
  id: string;
  name: string;
  color: string;
  lastCall: string;
}

export function OopsVisualizer() {
  const [instances, setInstances] = useState<CarInstance[]>([
    { id: 'obj1', name: 'Swift', color: 'White', lastCall: 'Not called yet' },
  ]);
  const [newName, setNewName] = useState('Creta');
  const [newColor, setNewColor] = useState('Midnight Black');

  const createObject = () => {
    const nextId = `obj${instances.length + 1}`;
    setInstances((prev) => [
      ...prev,
      {
        id: nextId,
        name: newName.trim() || 'Swift',
        color: newColor.trim() || 'White',
        lastCall: `Created ${nextId} = Car()`,
      },
    ]);
  };

  const callShow = (id: string) => {
    setInstances((prev) =>
      prev.map((inst) =>
        inst.id === id
          ? {
              ...inst,
              lastCall: `self -> ${id} | Hello from Car! Car name: ${inst.name} (${inst.color})`,
            }
          : inst,
      ),
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card card-pad" style={{ padding: 14, borderStyle: 'dashed' }}>
        <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 6 }}>
          Blueprint: class Car
        </div>
        <div style={{ fontFamily: 'monospace', fontSize: '0.86rem', lineHeight: 1.6 }}>
          <div>Attributes: name = "Swift", color = "White"</div>
          <div>Methods: greet(self), show(self) → calls self.greet() &amp; prints self.name</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          className="input"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Car name"
          aria-label="New car object name"
          style={{ maxWidth: 160 }}
        />
        <input
          type="text"
          className="input"
          value={newColor}
          onChange={(e) => setNewColor(e.target.value)}
          placeholder="Car color"
          aria-label="New car object color"
          style={{ maxWidth: 160 }}
        />
        <button type="button" className="btn btn-sm btn-primary" onClick={createObject}>
          + Instantiate obj = Car()
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        {instances.map((inst) => (
          <motion.div
            key={inst.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card card-pad"
            style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontFamily: 'monospace' }}>{inst.id}</span>
              <span className="badge">{inst.color}</span>
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '0.88rem' }}>
              {inst.id}.name = "{inst.name}"
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => callShow(inst.id)}
            >
              Run {inst.id}.show()
            </button>
            <div className="muted-text" style={{ fontSize: '0.82rem', fontFamily: 'monospace' }}>
              {inst.lastCall}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
