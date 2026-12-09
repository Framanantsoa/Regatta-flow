import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true,
});

export function AutocompleteInput({
  id,
  name,
  label,
  value,
  onChange,
  onSelectSuggestion,
  lookupEndpoint, // e.g. '/crews/lookup/skippers'
  placeholder = '',
  error = '',
  required = false,
  disabled = false,
  minChars = 1,
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const skipFetchRef = useRef(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!lookupEndpoint || disabled) return;

    if (skipFetchRef.current) {
      skipFetchRef.current = false;
      return;
    }

    const query = String(value ?? '').trim();
    if (query.length < minChars) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get(lookupEndpoint, { params: { name: query } });
        const list = res.data?.data ?? res.data ?? [];
        setSuggestions(Array.isArray(list) ? list : []);
        setIsOpen(true);
        setActiveIndex(-1);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [value, lookupEndpoint, minChars, disabled]);

  const handleSelect = (item) => {
    skipFetchRef.current = true;
    setIsOpen(false);
    setActiveIndex(-1);
    onChange({ target: { name, value: item.name } });
    if (onSelectSuggestion) {
      onSelectSuggestion(item);
    }
  };

  const handleKeyDown = (e) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(suggestions[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div className="field" ref={containerRef} style={{ position: 'relative' }}>
      {label && (
        <label htmlFor={id} className="label has-text-dark">
          {label} {required && <span className="has-text-danger">*</span>}
        </label>
      )}

      <div className={`control has-icons-left ${loading ? 'is-loading' : ''}`}>
        <input
          id={id}
          name={name}
          type="text"
          autoComplete="off"
          className={`input ${error ? 'is-danger' : ''}`}
          placeholder={placeholder}
          value={value ?? ''}
          onChange={(e) => {
            onChange(e);
            if (String(e.target.value).trim().length >= minChars) {
              setIsOpen(true);
            }
          }}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <span className="icon is-small is-left">
          <MagnifyingGlassIcon style={{ width: '1rem', height: '1rem' }} />
        </span>
      </div>

      {isOpen && suggestions.length > 0 && (
        <div
          className="box p-1 mt-1"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            zIndex: 30,
            maxHeight: '13.5rem',
            overflowY: 'auto',
            border: '1px solid #dbdbdb',
            boxShadow: '0 8px 20px rgba(10, 10, 10, 0.1)',
          }}
        >
          {suggestions.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${item.id ?? item.name}-${idx}`}
                type="button"
                className={`button is-fullwidth is-justify-content-space-between is-small mb-1 ${
                  isActive ? 'is-link is-light' : 'is-white'
                }`}
                style={{ border: 'none', textAlign: 'left' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(item);
                }}
              >
                <span className="has-text-weight-medium">{item.name}</span>
                {item.id != null && (
                  <span className="tag is-rounded is-light is-size-7">#{item.id}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {error && <p className="help is-danger">{error}</p>}
    </div>
  );
}

export default AutocompleteInput;
