import { motion } from 'framer-motion';
import type { VisualizerId } from '../types/course';
import { StringsVisualizer } from './visualizers/StringsVisualizer';
import { ListsVisualizer } from './visualizers/ListsVisualizer';
import { DictionariesVisualizer } from './visualizers/DictionariesVisualizer';
import { TuplesVisualizer } from './visualizers/TuplesVisualizer';
import { SetsVisualizer } from './visualizers/SetsVisualizer';
import { ModulesVisualizer } from './visualizers/ModulesVisualizer';
import { ProductManagerVisualizer } from './visualizers/ProductManagerVisualizer';
import { RpsVisualizer } from './visualizers/RpsVisualizer';
import { FunctionsVisualizer } from './visualizers/FunctionsVisualizer';
import { FilesExceptionsVisualizer } from './visualizers/FilesExceptionsVisualizer';
import { OopsVisualizer } from './visualizers/OopsVisualizer';

interface VisualizersViewProps {
  activeVisualizer: VisualizerId;
  onSelectVisualizer: (id: VisualizerId) => void;
}

const VIZ_META: { id: VisualizerId; title: string; subtitle: string }[] = [
  { id: 'strings', title: '1. Strings', subtitle: 'Positive & negative indices, [start:end:step] slicing & immutability' },
  { id: 'lists', title: '2. Lists', subtitle: 'append(), insert(), pop(), sort(), deduplication & even/odd split' },
  { id: 'dictionaries', title: '3. Dictionaries', subtitle: 'Key-value locker cards, lookup, update & pop(key)' },
  { id: 'tuples', title: '4. Tuples', subtitle: 'Locked elements, immutability & packing/unpacking animation' },
  { id: 'sets', title: '5. Sets (Venn)', subtitle: 'Interactive Venn diagram for |, &, -, and ^' },
  { id: 'modules', title: '6. Built-in Modules', subtitle: 'Live math, time & random module demonstrations' },
  { id: 'product-manager', title: '7. Product Manager', subtitle: 'Live list-of-dicts state & serial_number - 1 pop mapping' },
  { id: 'rps', title: '8. Rock-Paper-Scissors', subtitle: 'Playable 3-round match against random.choice() bot' },
  { id: 'functions', title: '9. Functions & Lambdas', subtitle: '5 argument types (*args, **kwargs) & lambda/map/filter pipeline' },
  { id: 'files-exceptions', title: '10. Exceptions & Files', subtitle: 'try/except error simulator & w/a/r file mode explorer' },
  { id: 'oops', title: '11. OOPs & self', subtitle: 'Instantiate Car objects, attributes & self method binding' },
];

export function VisualizersView({
  activeVisualizer,
  onSelectVisualizer,
}: VisualizersViewProps) {
  const current = VIZ_META.find((v) => v.id === activeVisualizer) ?? VIZ_META[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
    >
      <div>
        <span className="badge badge-accent" style={{ marginBottom: 6 }}>
          11 Interactive Concept Labs
        </span>
        <h1 className="section-title" style={{ margin: 0, fontSize: '1.5rem' }}>
          Animated Concept Visualizers
        </h1>
      </div>

      <div className="viz-tabs" role="tablist" aria-label="Concept visualizers">
        {VIZ_META.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === activeVisualizer}
            className={`btn btn-sm ${v.id === activeVisualizer ? 'btn-primary' : ''}`}
            onClick={() => onSelectVisualizer(v.id)}
          >
            {v.title}
          </button>
        ))}
      </div>

      <div className="card card-pad">
        <div style={{ marginBottom: 18 }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem', fontWeight: 700 }}>
            {current.title}
          </h2>
          <p className="muted-text" style={{ margin: 0, fontSize: '0.88rem' }}>
            {current.subtitle}
          </p>
        </div>

        {activeVisualizer === 'strings' && <StringsVisualizer />}
        {activeVisualizer === 'lists' && <ListsVisualizer />}
        {activeVisualizer === 'dictionaries' && <DictionariesVisualizer />}
        {activeVisualizer === 'tuples' && <TuplesVisualizer />}
        {activeVisualizer === 'sets' && <SetsVisualizer />}
        {activeVisualizer === 'modules' && <ModulesVisualizer />}
        {activeVisualizer === 'product-manager' && <ProductManagerVisualizer />}
        {activeVisualizer === 'rps' && <RpsVisualizer />}
        {activeVisualizer === 'functions' && <FunctionsVisualizer />}
        {activeVisualizer === 'files-exceptions' && <FilesExceptionsVisualizer />}
        {activeVisualizer === 'oops' && <OopsVisualizer />}
      </div>
    </motion.div>
  );
}
