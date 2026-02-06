import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Play, Pause } from 'lucide-react';

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showYesMessage, setShowYesMessage] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Initialize NO button position to align with YES button in the same row
  useEffect(() => {
    const initializePosition = () => {
      if (containerRef.current && yesButtonRef.current) {
        const container = containerRef.current.getBoundingClientRect();
        const yesButton = yesButtonRef.current.getBoundingClientRect();
        const buttonWidth = 128; // w-32
        const gap = 32; // gap-8
        
        // Position NO button to the right of YES button initially
        const yesButtonCenterX = yesButton.left - container.left + yesButton.width / 2;
        const noButtonX = yesButtonCenterX + yesButton.width / 2 + gap;
        const noButtonY = yesButton.top - container.top;
        
        setNoButtonPosition({
          x: noButtonX,
          y: noButtonY
        });
        setIsInitialized(true);
      }
    };

    initializePosition();
    window.addEventListener('resize', initializePosition);
    return () => window.removeEventListener('resize', initializePosition);
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current || !yesButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const yesButton = yesButtonRef.current.getBoundingClientRect();
    const buttonWidth = 128;
    const buttonHeight = 48;
    const padding = 20;
    const safeDistance = 160; // Minimum distance from YES button to avoid overlap

    // Calculate safe bounds
    const maxX = container.width - buttonWidth - padding;
    const maxY = container.height - buttonHeight - padding;

    let newX, newY;
    let attempts = 0;
    const maxAttempts = 50;

    // Keep trying until we find a position that doesn't overlap with YES button
    do {
      newX = Math.random() * (maxX - padding) + padding;
      newY = Math.random() * (maxY - padding) + padding;
      
      // Calculate distance from YES button center
      const yesCenterX = yesButton.left - container.left + yesButton.width / 2;
      const yesCenterY = yesButton.top - container.top + yesButton.height / 2;
      const noCenterX = newX + buttonWidth / 2;
      const noCenterY = newY + buttonHeight / 2;
      
      const distance = Math.sqrt(
        Math.pow(noCenterX - yesCenterX, 2) + Math.pow(noCenterY - yesCenterY, 2)
      );
      
      if (distance >= safeDistance) {
        break;
      }
      
      attempts++;
    } while (attempts < maxAttempts);

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setShowYesMessage(true);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (showYesMessage) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="flex justify-center">
              <Heart className="w-32 h-32 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-rose-600 dark:text-rose-400">
              Yay! 💕
            </h1>
            <p className="text-2xl md:text-4xl text-rose-700 dark:text-rose-300 font-medium">
              I knew you'd say yes!
            </p>
            <p className="text-lg md:text-xl text-rose-600 dark:text-rose-400">
              Happy Valentine's Day Puchki
            </p>
          </div>
        </div>

        {/* Music Control */}
        <div className="fixed top-4 right-4">
          <Button
            onClick={toggleMusic}
            size="icon"
            variant="outline"
            className="w-12 h-12 rounded-full bg-white/80 dark:bg-rose-950/80 backdrop-blur-sm border-rose-300 dark:border-rose-700 hover:bg-rose-50 dark:hover:bg-rose-900"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            ) : (
              <Play className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            )}
          </Button>
        </div>

        {/* Footer */}
        <footer className="py-6 text-center text-sm text-rose-600/70 dark:text-rose-400/70">
          <p>
            © 2026. Built with <Heart className="inline w-4 h-4 fill-rose-500 text-rose-500" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>

        {/* Audio Element */}
        <audio ref={audioRef} loop>
          <source src="/assets/audio/valentine-bg.mp3" type="audio/mpeg" />
        </audio>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950">
      <main className="flex-1 flex items-center justify-center p-4">
        <div 
          ref={containerRef}
          className="relative w-full max-w-4xl h-[600px] flex flex-col items-center justify-center"
        >
          {/* Heading */}
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-rose-600 dark:text-rose-400 tracking-tight leading-tight">
              Hey Babe! Will you be my VALENTINE?
            </h1>
            <div className="flex justify-center gap-2 text-4xl">
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse" />
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse delay-75" />
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse delay-150" />
            </div>
          </div>

          {/* Button Row - YES button in normal flow */}
          <div className="flex gap-8">
            <Button
              ref={yesButtonRef}
              onClick={handleYesClick}
              size="lg"
              className="w-32 h-12 text-xl font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
            >
              YES
            </Button>
          </div>

          {/* NO Button - Evasive (positioned absolutely to allow movement) */}
          {isInitialized && (
            <Button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              size="lg"
              variant="outline"
              className="absolute w-32 h-12 text-xl font-bold border-2 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400 dark:hover:bg-rose-950 transition-all duration-200 cursor-pointer"
              style={{
                left: `${noButtonPosition.x}px`,
                top: `${noButtonPosition.y}px`,
                transition: 'left 0.3s ease-out, top 0.3s ease-out'
              }}
            >
              NO
            </Button>
          )}
        </div>
      </main>

      {/* Music Control */}
      <div className="fixed top-4 right-4">
        <Button
          onClick={toggleMusic}
          size="icon"
          variant="outline"
          className="w-12 h-12 rounded-full bg-white/80 dark:bg-rose-950/80 backdrop-blur-sm border-rose-300 dark:border-rose-700 hover:bg-rose-50 dark:hover:bg-rose-900"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          ) : (
            <Play className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          )}
        </Button>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-rose-600/70 dark:text-rose-400/70">
        <p>
          © 2026. Built with <Heart className="inline w-4 h-4 fill-rose-500 text-rose-500" /> using{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="/assets/audio/valentine-bg.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}

export default App;
