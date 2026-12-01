import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
}

export function ProductManagerVisualizer() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'Laptop', price: '55000' },
    { id: 2, name: 'Mouse', price: '800' },
  ]);
  const [name, setName] = useState('Keyboard');
  const [price, setPrice] = useState('1500');
  const [lastAction, setLastAction] = useState('Ready: Add or remove products to see li.append() & li.pop(serial - 1).');

  const handleAdd = () => {
    const n = name.trim();
    const p = price.trim();
    if (!n || !p) return;
    setProducts((prev) => [...prev, { id: Date.now(), name: n, price: p }]);
    setLastAction(`li.append({"name": "${n}", "price": "${p}"})`);
    setName('');
    setPrice('');
  };

  const handleRemove = (index: number) => {
    const serial = index + 1;
    const target = products[index];
    setProducts((prev) => prev.filter((_, i) => i !== index));
    setLastAction(`User entered serial_number=${serial} → li.pop(${serial} - 1) removed "${target.name}" at index ${index}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Add Form */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product name"
          style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
          }}
        />
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price (Rs.)"
          style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 120,
          }}
        />
        <button type="button" className="btn btn-sm btn-primary" onClick={handleAdd}>
          <Plus size={14} /> 1. Add Product
        </button>
      </div>

      <div className="grid-2">
        {/* User View (1-based serial numbers) */}
        <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
          <h4 style={{ margin: '0 0 10px', fontSize: '0.9rem' }}>
            2. View Products (1-based Serial Numbers)
          </h4>
          {products.length === 0 ? (
            <p className="muted-text" style={{ fontSize: '0.84rem', margin: 0 }}>No products in list.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <AnimatePresence>
                {products.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.84rem' }}>
                      <strong>{idx + 1}.</strong> {item.name} — Rs. {item.price}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => handleRemove(idx)}
                      title={`Remove serial ${idx + 1} (index ${idx})`}
                    >
                      <Trash2 size={13} style={{ color: 'var(--rose)' }} />
                      <span>pop({idx + 1} - 1)</span>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Underlying Python Data Structure */}
        <div>
          <h4 style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
            Live Python State (<code className="mono">li = [...]</code>)
          </h4>
          <pre className="code-block" style={{ fontSize: '0.78rem', whiteSpace: 'pre-wrap' }}>
            {`li = [\n${products
              .map((p, i) => `  # index ${i} (serial ${i + 1})\n  {"name": "${p.name}", "price": "${p.price}"}`)
              .join(',\n')}\n]`}
          </pre>
        </div>
      </div>

      <div className="mono" style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--teal-soft)', fontSize: '0.83rem' }}>
        {lastAction}
      </div>
    </div>
  );
}
