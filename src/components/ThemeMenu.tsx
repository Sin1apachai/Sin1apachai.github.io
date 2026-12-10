import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Moon, Sun, Newspaper } from 'lucide-react';
import { useEdition } from '../app/context';
import type { Theme } from '../types/content';

export default function ThemeMenu({
  theme,
  onChange,
}: {
  theme: Theme;
  onChange: (theme: Theme) => void;
}) {
  const { t, language } = useEdition();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const themes: Theme[] = ['classic', 'modern', 'night'];
  const descriptions =
    language === 'th'
      ? ['กระดาษสีครีม', 'กระดาษสีขาว', 'อ่านสบายในแสงน้อย']
      : ['Warm paper & ink', 'A crisp white page', 'For quieter hours'];
  useEffect(() => {
    if (!open) return;
    items.current[themes.indexOf(theme)]?.focus();
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
    // The selected option receives focus only when the menu opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const current = items.current.findIndex((item) => item === document.activeElement);
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? 2
            : (current + (event.key === 'ArrowUp' ? 2 : 1)) % 3;
      items.current[next]?.focus();
    }
  }
  const Icon = theme === 'night' ? Moon : theme === 'modern' ? Sun : Newspaper;
  return (
    <div className="theme-picker" ref={root} onKeyDown={handleKey}>
      <button
        ref={trigger}
        className="theme-trigger"
        aria-label={`${t.theme}: ${t[theme]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="edition-menu"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Icon size={15} aria-hidden="true" />
        <span>{t[theme]}</span>
        <ChevronDown size={12} aria-hidden="true" className={open ? 'turned' : ''} />
      </button>
      {open && (
        <div className="edition-menu" id="edition-menu" role="menu" aria-label={t.theme}>
          <p className="menu-heading" role="presentation">
            {language === 'th' ? 'เลือกฉบับที่อยากอ่าน' : 'Choose your edition'}
          </p>
          {themes.map((value, index) => (
            <button
              key={value}
              ref={(node) => {
                items.current[index] = node;
              }}
              role="menuitemradio"
              aria-checked={theme === value}
              aria-label={t[value]}
              tabIndex={-1}
              onClick={() => {
                onChange(value);
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              <span className={`edition-swatch ${value}`} aria-hidden="true">
                H
              </span>
              <span className="edition-option-copy">
                <strong>{t[value]}</strong>
                <small>{descriptions[index]}</small>
              </span>
              {theme === value && <Check size={15} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
