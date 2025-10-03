import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import OptionSelector from './components/OptionSelector';
import PromptInput from './components/PromptInput';
import SettingsPanel from './components/SettingsPanel';
import ResultDisplay from './components/ResultDisplay';
import { WandIcon } from './components/icons/WandIcon';
import { Lighting } from './types';
import { MATERIALS, STYLES, RESOLUTIONS } from './constants';
import { generateSculpture } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(MATERIALS[0].id);
  const [selectedStyle, setSelectedStyle] = useState<string>(STYLES[0].id);
  const [prompt, setPrompt] = useState<string>('Intricate classical baroque style wood carving, ornate decorative relief, detailed floral motifs and swirling acanthus leaves, dark polished wood, rich texture, dramatic studio lighting.');
  const [lighting, setLighting] = useState<Lighting>(Lighting.Dramatic);
  const [resolution, setResolution] = useState<string>(RESOLUTIONS[1].id);
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((file: File) => {
    setUploadedImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleGenerate = async () => {
    if (!uploadedImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    const materialName = MATERIALS.find(m => m.id === selectedMaterial)?.name || '';
    const styleName = STYLES.find(s => s.id === selectedStyle)?.name || '';
    const resolutionName = RESOLUTIONS.find(r => r.id === resolution)?.name || '';

    try {
      const result = await generateSculpture({
        image: uploadedImage,
        material: materialName,
        style: styleName,
        prompt,
        lighting,
        resolution: resolutionName,
      });
      setGeneratedImage(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = useCallback(() => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.href = generatedImage;
    
    // Extract file extension from mime type for a better filename
    const mimeType = generatedImage.substring(generatedImage.indexOf(':') + 1, generatedImage.indexOf(';'));
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `sculpture-${Date.now()}.${extension}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedImage]);
  
  const isGenerateDisabled = !uploadedImage || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Controls Column */}
          <div className="flex flex-col gap-4">
            <ImageUploader onImageUpload={handleImageUpload} previewUrl={uploadedImagePreview} />
            
            <div className="bg-gray-800/50 p-4 rounded-lg flex flex-col gap-6">
                <h3 className="text-sm font-medium text-gray-300 -mb-2">2. Customize Sculpture</h3>
                <OptionSelector
                label="Select Material"
                options={MATERIALS}
                selectedOption={selectedMaterial}
                onSelect={setSelectedMaterial}
                />
                 <OptionSelector
                label="Select Style"
                options={STYLES}
                selectedOption={selectedStyle}
                onSelect={setSelectedStyle}
                />
            </div>
            
            <PromptInput prompt={prompt} setPrompt={setPrompt} />
            <SettingsPanel 
                lighting={lighting}
                setLighting={setLighting}
                resolution={resolution}
                setResolution={setResolution}
                resolutions={RESOLUTIONS}
            />
            
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className={`w-full flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-purple-500/50
                ${isGenerateDisabled 
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg'
                }`}
            >
              <WandIcon className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Generating...' : 'Generate Sculpture'}
            </button>
          </div>

          {/* Result Column */}
          <ResultDisplay
            isLoading={isLoading}
            generatedImage={generatedImage}
            error={error}
            onDownload={handleDownload}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
