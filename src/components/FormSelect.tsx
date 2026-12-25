import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

type FormSelectProps = {
  id?: string;
  name?: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  invalid?: boolean;
  describedBy?: string;
};

export function FormSelect({ id, name, value, options, onChange, placeholder = 'Select an option', ariaLabel, invalid = false, describedBy }: FormSelectProps) {
  const generatedId = useId();
  const listId = `${id ?? generatedId}-options`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(Math.max(0, options.indexOf(value)));
  const searchable = options.length >= 8;
  const filtered = useMemo(() => options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase())), [options, query]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    if (searchable) searchRef.current?.focus();
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, searchable]);

  useEffect(() => {
    if (activeIndex >= filtered.length) setActiveIndex(Math.max(0, filtered.length - 1));
  }, [activeIndex, filtered.length]);

  const show = () => {
    setQuery('');
    const selected = options.indexOf(value);
    setActiveIndex(selected >= 0 ? selected : 0);
    setOpen(true);
  };
  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
    setQuery('');
    triggerRef.current?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === ' ' && event.target instanceof HTMLInputElement) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) show();
      else setActiveIndex((index) => Math.min(filtered.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) show();
      else setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      setActiveIndex(Math.max(0, filtered.length - 1));
    } else if ((event.key === 'Enter' || event.key === ' ') && open && filtered[activeIndex]) {
      event.preventDefault();
      choose(filtered[activeIndex]);
    }
  };

  const activeOption = filtered[activeIndex];
  return <div className={`form-select ${open ? 'is-open' : ''} ${invalid ? 'has-error' : ''}`} ref={rootRef} onKeyDown={onKeyDown}>
    <button ref={triggerRef} id={id} name={name} data-autofill-key={name} className="form-select-trigger" type="button" role="combobox" aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-invalid={invalid || undefined} aria-describedby={describedBy} aria-activedescendant={open && activeOption ? `${listId}-${filtered.indexOf(activeOption)}` : undefined} onClick={() => open ? setOpen(false) : show()}>
      <span className={value ? '' : 'form-select-placeholder'}>{value || placeholder}</span><ChevronDown size={16} aria-hidden="true" />
    </button>
    {open && <div className="form-select-popover" id={listId} role="listbox" aria-label={ariaLabel ?? placeholder}>
      {searchable && <label className="form-select-search"><Search size={14} aria-hidden="true" /><input ref={searchRef} type="search" value={query} placeholder="Search options" aria-label="Search options" onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }} /></label>}
      <div className="form-select-options">
        {filtered.length ? filtered.map((option, index) => <button key={option} id={`${listId}-${index}`} className={`form-select-option ${value === option ? 'is-selected' : ''} ${index === activeIndex ? 'is-active' : ''}`} type="button" role="option" aria-selected={value === option} tabIndex={-1} onMouseEnter={() => setActiveIndex(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(option)}><span>{option}</span>{value === option && <Check size={15} aria-hidden="true" />}</button>) : <span className="form-select-empty">No matching options</span>}
      </div>
    </div>}
  </div>;
}
