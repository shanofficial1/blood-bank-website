import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";

interface SearchDropdownProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
  disabled?: boolean;
}

export default function SearchDropdown({
  options,
  value,
  onChange,
  placeholder,
  label,
  disabled = false,
}: SearchDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter options based on search query
  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Reset focus and search when opening/closing
  useEffect(() => {
    if (isOpen) {
      setSearchQuery("");
      setFocusedIndex(-1);
      // Small timeout to allow input rendering before focusing
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === "Enter" || e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prevIndex) =>
          prevIndex < filteredOptions.length - 1 ? prevIndex + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : filteredOptions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < filteredOptions.length) {
          onChange(filteredOptions[focusedIndex]);
          setIsOpen(false);
        } else if (filteredOptions.length > 0) {
          // Select first item if nothing was focused but Enter is pressed
          onChange(filteredOptions[0]);
          setIsOpen(false);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        break;
      case "Tab":
        // Let natural focus flow, but close the dropdown
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  const selectedDisplay = value || placeholder;

  return (
    <div className="relative w-full text-left" ref={dropdownRef} id={`dropdown-${label?.toLowerCase().replace(/\s+/g, '-') || 'search'}`}>
      {label && (
        <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">
          {label}
        </label>
      )}
      
      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className={`w-full flex items-center justify-between px-4 h-12 bg-slate-50 border border-slate-200 rounded-xl transition-all outline-none text-sm text-slate-800 ${
          disabled
            ? "bg-slate-100 cursor-not-allowed text-slate-400"
            : "focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary hover:border-slate-300 cursor-pointer"
        } ${isOpen ? "bg-white ring-1 ring-primary border-primary" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        disabled={disabled}
      >
        <span className={value ? "text-slate-800 font-semibold" : "text-slate-400 font-medium"}>
          {selectedDisplay}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-72 overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-1 duration-200">
          {/* Search Box */}
          <div className="relative flex items-center border-b border-slate-200 px-3 py-2 bg-slate-50">
            <Search className="w-4 h-4 text-slate-400 mr-2 opacity-80" />
            <input
              type="text"
              ref={searchInputRef}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setFocusedIndex(-1); // Reset focus index on type
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search option..."
              className="w-full bg-transparent border-none outline-none py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-0"
            />
          </div>

          {/* Options List */}
          <ul
            className="overflow-y-auto flex-grow max-h-56 py-1 scrollbar-thin"
            role="listbox"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => {
                const isSelected = option === value;
                const isFocused = index === focusedIndex;

                return (
                  <li
                    key={option}
                    onClick={() => {
                      onChange(option);
                      setIsOpen(false);
                    }}
                    onMouseEnter={() => setFocusedIndex(index)}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center justify-between ${
                      isSelected
                        ? "bg-red-50 text-primary font-bold"
                        : isFocused
                        ? "bg-slate-50 text-slate-800"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <span>{option}</span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </li>
                );
              })
            ) : (
              <li className="px-4 py-3 text-center text-sm text-slate-400">
                No matching options
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
