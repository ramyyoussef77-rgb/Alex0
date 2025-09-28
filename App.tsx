import React, { useState } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import type { Language, HistoricalPlace, Event, Service, NewsItem } from './types';
import { historicalPlaces as initialPlaces, events, services, news } from './data/workflows';
import Sidebar from './components/NodeCard'; // Remapped to Sidebar component
import InfoCard from './components/NodeDetails'; // Remapped to InfoCard component
import { imageUrlToBase64 } from './utils';
import FloatingActionButton from './components/FloatingActionButton';
import ChatModal from './components/ChatModal';

type View = 'news' | 'places' | 'events' | 'services';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('places');
  const [language, setLanguage] = useState<Language>('en');
  const [places, setPlaces] = useState<HistoricalPlace[]>(initialPlaces);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [activeVisions, setActiveVisions] = useState<Record<string, 'original' | 'ancient' | 'futuristic'>>({});
  
  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isBotTyping, setIsBotTyping] = useState(false);


  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setIsBotTyping(true);

    try {
        const systemInstruction = `You are Alex, a helpful and knowledgeable guide to the city of Alexandria, Egypt. You are friendly and must speak in the same language as the user's prompt (${language === 'en' ? 'English' : 'Arabic'}). Keep your answers concise and relevant to Alexandria.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: text,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: response.text,
            sender: 'bot'
        };
        setMessages(prev => [...prev, botMessage]);

    } catch (error) {
        console.error("Error sending message:", error);
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Sorry, I'm having trouble connecting right now. Please try again later.",
            sender: 'bot'
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsBotTyping(false);
    }
  };

  const handleGenerateVision = async (placeName: string, vision: 'ancient' | 'futuristic') => {
      const placeIndex = places.findIndex(p => p.name.en === placeName);
      if (placeIndex === -1) return;
      
      const place = places[placeIndex];
      
      const existingImage = vision === 'ancient' ? place.generatedAncient : place.generatedFuturistic;
      if (existingImage) {
        setActiveVisions(prev => ({ ...prev, [placeName]: vision }));
        return;
      }

      setIsGenerating(placeName);
      setActiveVisions(prev => ({ ...prev, [placeName]: vision }));

      try {
        const { base64Data, mimeType } = await imageUrlToBase64(place.photo);
        
        const prompt = vision === 'ancient' 
            ? "Reimagine this scene as if it were from antiquity. The structures should look newly built, vibrant, and part of a bustling ancient city. Keep the original composition."
            : "Transform this image into a futuristic, cyberpunk dystopia. Add neon lights, holographic advertisements, futuristic vehicles, and towering brutalist structures in the background, while maintaining the essence of the original landmark.";

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
              parts: [
                { inlineData: { data: base64Data, mimeType: mimeType } },
                { text: prompt },
              ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);

        if (imagePart && imagePart.inlineData) {
            const newImageDataBase64 = imagePart.inlineData.data;
            const newMimeType = imagePart.inlineData.mimeType;
            const newImageDataUrl = `data:${newMimeType};base64,${newImageDataBase64}`;
            
            setPlaces(prevPlaces => prevPlaces.map((p, index) => {
                if (index === placeIndex) {
                    return {
                        ...p,
                        ...(vision === 'ancient' ? { generatedAncient: newImageDataUrl } : { generatedFuturistic: newImageDataUrl }),
                    };
                }
                return p;
            }));
        } else {
             console.error("No image part in response");
        }

      } catch (error) {
        console.error("Error generating vision:", error);
        setActiveVisions(prev => ({ ...prev, [placeName]: 'original' }));
      } finally {
        setIsGenerating(null);
      }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'news':
        return news.map((item, index) => (
          <InfoCard key={index} imageUrl={item.image} title={item.title[language]} subtitle={new Date(item.date).toLocaleDateString()}>
            <p>{item.summary[language]}</p>
          </InfoCard>
        ));
      case 'places':
        return places.map((place) => {
          const placeName = place.name.en;
          const activeVision = activeVisions[placeName] || 'original';
          let imageUrl = place.photo;
          if (activeVision === 'ancient' && place.generatedAncient) {
            imageUrl = place.generatedAncient;
          } else if (activeVision === 'futuristic' && place.generatedFuturistic) {
            imageUrl = place.generatedFuturistic;
          }

          return (
            <InfoCard 
              key={placeName} 
              imageUrl={imageUrl} 
              title={place.name[language]}
              isGenerating={isGenerating === placeName}
              onGenerateVision={(vision) => handleGenerateVision(placeName, vision)}
              onVisionChange={(vision) => setActiveVisions(prev => ({...prev, [placeName]: vision}))}
              activeVision={activeVision}
              hasGeneratedVisions={!!(place.generatedAncient || place.generatedFuturistic)}
            >
              <p>{place.desc[language]}</p>
            </InfoCard>
          );
        });
      case 'events':
        return events.map((event, index) => (
          <InfoCard key={index} title={event.title[language]} subtitle={`${event.type} in ${event.neighborhood}`}>
            <p>Date: {new Date(event.date).toLocaleDateString()}</p>
          </InfoCard>
        ));
      case 'services':
        return services.map((service, index) => (
          <InfoCard key={index} title={service.name} subtitle={service.type}>
            <p>Address: {service.addr}</p>
            <p>Phone: {service.phone}</p>
          </InfoCard>
        ));
      default:
        return null;
    }
  };

  const viewTitles: Record<View, string> = {
    news: 'Latest News',
    places: 'Historical Places',
    events: 'Upcoming Events',
    services: 'Local Services',
  };
  
  const viewTitlesAr: Record<View, string> = {
    news: 'آخر الأخبار',
    places: 'أماكن تاريخية',
    events: 'الأحداث القادمة',
    services: 'خدمات محلية',
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="flex-shrink-0 bg-gray-800/50 border-b border-gray-700 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">{language === 'en' ? viewTitles[activeView] : viewTitlesAr[activeView]}</h2>
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 text-sm font-medium rounded-md transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-8 bg-gray-900" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #374151 1px, transparent 0)',
            backgroundSize: '2rem 2rem'
        }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {renderContent()}
          </div>
        </div>
        <FloatingActionButton onClick={() => setIsChatOpen(true)} />
        <ChatModal 
            isOpen={isChatOpen}
            onClose={() => setIsChatOpen(false)}
            messages={messages}
            onSendMessage={handleSendMessage}
            isBotTyping={isBotTyping}
            language={language}
        />
      </main>
    </div>
  );
};

export default App;