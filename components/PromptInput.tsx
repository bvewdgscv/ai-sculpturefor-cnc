
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt }) => {
  return (
    <div className="bg-gray-800/50 p-4 rounded-lg">
      <label htmlFor="prompt" className="block text-sm font-medium text-gray-300">
        3. Refine with a Prompt
      </label>
      <div className="mt-2">
        <textarea
          rows={4}
          name="prompt"
          id="prompt"
          className="block w-full rounded-md bg-gray-900/50 border-gray-600 focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm placeholder-gray-500"
          placeholder="e.g., Intricate floral motifs, swirling acanthus leaves, dark polished wood, rich texture..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
       <p className="mt-2 text-xs text-gray-500">Describe the details, mood, or elements you want to see.</p>
    </div>
  );
};

export default PromptInput;
