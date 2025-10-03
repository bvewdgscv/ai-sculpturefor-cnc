
import React from 'react';

interface Option {
  id: string;
  name: string;
}

interface OptionSelectorProps<T extends Option> {
  label: string;
  options: T[];
  selectedOption: string;
  onSelect: (id: string) => void;
}

const OptionSelector = <T extends Option,>({
  label,
  options,
  selectedOption,
  onSelect,
}: OptionSelectorProps<T>) => {
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-300 mb-3">
        {label}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`px-3 py-2 text-sm rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 text-center
              ${
                selectedOption === option.id
                  ? 'bg-cyan-500 text-white font-semibold shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OptionSelector;
