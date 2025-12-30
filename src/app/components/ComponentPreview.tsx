import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Eye } from 'lucide-react';
import { LuxuryButton, LuxuryCard } from './ui/LuxuryComponents';

interface ComponentPreviewProps {
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
}

/**
 * Component Preview - Shows the component alongside its code
 * Perfect for documentation and demos
 */
export function ComponentPreview({
  title,
  description,
  code,
  children,
}: ComponentPreviewProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3
            className="text-2xl font-bold text-[#2C2C2C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {title}
          </h3>
          {description && (
            <p
              className="text-sm text-[#666666] mt-1"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {description}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <LuxuryButton
            variant={showCode ? 'ghost' : 'secondary'}
            size="sm"
            icon={<Eye size={16} />}
            onClick={() => setShowCode(false)}
          >
            Preview
          </LuxuryButton>
          <LuxuryButton
            variant={showCode ? 'secondary' : 'ghost'}
            size="sm"
            icon={<Code size={16} />}
            onClick={() => setShowCode(true)}
          >
            Code
          </LuxuryButton>
        </div>
      </div>

      {/* Content */}
      <LuxuryCard variant="bordered" hover={false}>
        <AnimatePresence mode="wait">
          {!showCode ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-8"
            >
              {children}
            </motion.div>
          ) : (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <pre
                className="p-6 rounded-lg overflow-x-auto"
                style={{
                  background: 'linear-gradient(135deg, #2C2C2C 0%, #1A1A1A 100%)',
                  fontFamily: 'monospace',
                  fontSize: '14px',
                  lineHeight: '1.6',
                }}
              >
                <code className="text-[#E8F7F6]">{code}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </LuxuryCard>
    </div>
  );
}
