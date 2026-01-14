
import React, { useState, useEffect, useCallback } from 'react';
import { Book, AppState, BookStatus } from './types';
import { INITIAL_BOOKS, ASCII_LOGO, BOOT_SEQUENCE } from './constants';
import Typewriter from './components/Typewriter';
import VaultTable from './components/VaultTable';
import Scanner from './components/Scanner';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.BOOTING);
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [bootLineIndex, setBootLineIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [extractionId, setExtractionId] = useState("");
  const [newBook, setNewBook] = useState({ title: '', author: '' });
  const [feedback, setFeedback] = useState("");

  const handleBootComplete = useCallback(() => {
    if (bootLineIndex < BOOT_SEQUENCE.length - 1) {
      setBootLineIndex(prev => prev + 1);
    } else {
      setTimeout(() => setAppState(AppState.MAIN_MENU), 1000);
    }
  }, [bootLineIndex]);

  const handleMenuSelect = (choice: string) => {
    setFeedback("");
    switch (choice) {
      case '1': setAppState(AppState.VIEW_VAULT); break;
      case '2': setAppState(AppState.ADD_TOME); break;
      case '3': setAppState(AppState.EXTRACTING); break;
      case '4': setAppState(AppState.SHUTDOWN); break;
      default: setFeedback("INVALID COMMAND. ACCESS DENIED.");
    }
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author) return;
    
    const id = (Math.floor(Math.random() * 900) + 100).toString();
    const book: Book = {
      id,
      title: newBook.title,
      author: newBook.author,
      status: BookStatus.IN_VAULT
    };
    
    setBooks(prev => [...prev, book]);
    setNewBook({ title: '', author: '' });
    setFeedback(`TOME '${book.title}' RECORDED AT NODE ${id}.`);
    setAppState(AppState.MAIN_MENU);
  };

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    const book = books.find(b => b.id === extractionId || b.title.toLowerCase().includes(extractionId.toLowerCase()));
    
    if (book) {
      if (book.status === BookStatus.EXTRACTED) {
        setFeedback(`FAILURE: TARGET '${book.title}' IS ALREADY OUT OF VAULT.`);
        setAppState(AppState.MAIN_MENU);
      } else {
        setAppState(AppState.SCANNING);
      }
    } else {
      setFeedback(`ERROR: TARGET '${extractionId}' NOT FOUND IN ARCHIVES.`);
      setAppState(AppState.MAIN_MENU);
    }
  };

  const finishExtraction = () => {
    setBooks(prev => prev.map(b => 
      (b.id === extractionId || b.title.toLowerCase().includes(extractionId.toLowerCase())) 
      ? { ...b, status: BookStatus.EXTRACTED } 
      : b
    ));
    setAppState(AppState.SUCCESS);
    setTimeout(() => {
      setAppState(AppState.MAIN_MENU);
      setExtractionId("");
    }, 2500);
  };

  // Keyboard navigation for menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (appState === AppState.MAIN_MENU) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          handleMenuSelect(e.key);
        }
      } else if (e.key === 'Escape' && appState !== AppState.BOOTING && appState !== AppState.SCANNING) {
        setAppState(AppState.MAIN_MENU);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appState]);

  return (
    <div className="h-screen w-screen p-4 md:p-10 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Booting Sequence */}
      {appState === AppState.BOOTING && (
        <div className="w-full max-w-2xl text-left">
          {BOOT_SEQUENCE.slice(0, bootLineIndex + 1).map((line, idx) => (
            <Typewriter 
              key={idx} 
              text={line} 
              speed={20} 
              onComplete={idx === bootLineIndex ? handleBootComplete : undefined}
              className={`mb-2 ${idx === BOOT_SEQUENCE.length - 1 ? 'font-bold text-white' : ''}`}
            />
          ))}
        </div>
      )}

      {/* Main UI Container */}
      {(appState !== AppState.BOOTING && appState !== AppState.SHUTDOWN) && (
        <div className="w-full max-w-4xl border-2 border-[#00ff41] bg-black/80 p-6 relative overflow-hidden shadow-[0_0_20px_rgba(0,255,65,0.1)]">
          
          {/* Header */}
          <header className="mb-6 select-none">
            <pre className="text-[6px] md:text-[10px] leading-tight text-[#00ff41]">
              {ASCII_LOGO}
            </pre>
            <div className="flex justify-between items-center mt-4 border-y border-[#00ff41] py-1 text-[10px] md:text-xs">
              <span>USER: ARCHIVE_ADMIN</span>
              <span>IP: 127.0.0.1</span>
              <span>STATUS: ONLINE</span>
            </div>
          </header>

          {/* Dynamic Content */}
          <main className="min-h-[300px]">
            {feedback && (
              <div className="mb-4 text-red-500 font-bold bg-red-500/10 p-2 border border-red-500 animate-pulse text-sm">
                {feedback}
              </div>
            )}

            {appState === AppState.MAIN_MENU && (
              <div className="space-y-4">
                <h2 className="text-xl border-b border-[#00ff41] pb-2">MAIN TERMINAL INTERFACE</h2>
                <nav className="flex flex-col space-y-2 mt-4">
                  <button onClick={() => handleMenuSelect('1')} className="text-left hover:bg-[#00ff41] hover:text-black p-1 group transition-colors">
                    [1] VIEW_VAULT <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">-- List all registered tomes</span>
                  </button>
                  <button onClick={() => handleMenuSelect('2')} className="text-left hover:bg-[#00ff41] hover:text-black p-1 group transition-colors">
                    [2] ADD_TOME <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">-- Register new literary artifact</span>
                  </button>
                  <button onClick={() => handleMenuSelect('3')} className="text-left hover:bg-[#00ff41] hover:text-black p-1 group transition-colors">
                    [3] EXTRACT_BOOK <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">-- Deploy retrieval drone</span>
                  </button>
                  <button onClick={() => handleMenuSelect('4')} className="text-left hover:bg-[#00ff41] hover:text-black p-1 group transition-colors">
                    [4] SHUTDOWN <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">-- Terminate secure session</span>
                  </button>
                </nav>
                <div className="mt-8 pt-4 border-t border-[#003b00] text-xs text-green-800">
                  <p>AWAITING INPUT... SELECT OPTION OR PRESS [KEY]</p>
                </div>
              </div>
            )}

            {appState === AppState.VIEW_VAULT && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex justify-between items-center border-b border-[#00ff41] pb-2">
                  <h2 className="text-xl">VAULT CONTENTS</h2>
                  <button onClick={() => setAppState(AppState.MAIN_MENU)} className="text-xs hover:text-white">[BACK TO MENU]</button>
                </div>
                <VaultTable books={books} />
              </div>
            )}

            {appState === AppState.ADD_TOME && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex justify-between items-center border-b border-[#00ff41] pb-2">
                  <h2 className="text-xl">NEW ARTIFACT REGISTRATION</h2>
                  <button onClick={() => setAppState(AppState.MAIN_MENU)} className="text-xs hover:text-white">[CANCEL]</button>
                </div>
                <form onSubmit={handleAddBook} className="space-y-6 mt-4">
                  <div>
                    <label className="block text-xs mb-1 opacity-70">ARTIFACT TITLE:</label>
                    <input 
                      autoFocus
                      type="text" 
                      value={newBook.title}
                      onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                      className="w-full bg-black border border-[#00ff41] p-2 outline-none focus:ring-1 focus:ring-[#00ff41]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1 opacity-70">ORIGIN AUTHOR:</label>
                    <input 
                      type="text" 
                      value={newBook.author}
                      onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                      className="w-full bg-black border border-[#00ff41] p-2 outline-none focus:ring-1 focus:ring-[#00ff41]"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-[#00ff41] text-[#0d0208] font-bold py-2 hover:bg-white transition-colors"
                  >
                    COMMIT RECORD TO DATABASE
                  </button>
                </form>
              </div>
            )}

            {appState === AppState.EXTRACTING && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex justify-between items-center border-b border-[#00ff41] pb-2">
                  <h2 className="text-xl">RETRIEVAL SEQUENCE</h2>
                  <button onClick={() => setAppState(AppState.MAIN_MENU)} className="text-xs hover:text-white">[CANCEL]</button>
                </div>
                <div className="mt-4">
                  <p className="text-sm mb-4">ENTER UNIQUE ID OR FRAGMENT OF TITLE FOR EXTRACTION:</p>
                  <form onSubmit={handleExtract} className="flex space-x-2">
                    <input 
                      autoFocus
                      type="text" 
                      value={extractionId}
                      onChange={(e) => setExtractionId(e.target.value)}
                      placeholder="e.g. 101 or Necronomicon"
                      className="flex-1 bg-black border border-[#00ff41] p-2 outline-none focus:ring-1 focus:ring-[#00ff41]"
                    />
                    <button type="submit" className="border border-[#00ff41] px-4 hover:bg-[#00ff41] hover:text-black transition-colors">
                      LOCATE
                    </button>
                  </form>
                </div>
              </div>
            )}

            {appState === AppState.SCANNING && (
              <Scanner targetId={extractionId} onComplete={finishExtraction} />
            )}

            {appState === AppState.SUCCESS && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 animate-pulse">
                <div className="text-4xl text-white font-bold tracking-tighter">SUCCESS</div>
                <p className="text-[#00ff41]">ARTIFACT UNLOCKED. EXTRACTING NOW...</p>
                <div className="text-[8px] opacity-50">REDIRECTING TO MAIN TERMINAL...</div>
              </div>
            )}
          </main>

          {/* Footer Decorations */}
          <footer className="mt-6 flex justify-between text-[10px] opacity-40 border-t border-[#003b00] pt-2">
            <span>MEM_USAGE: 42.1MB / 128.0MB</span>
            <span className="animate-pulse">CONNECTED_VIA_SSH_V2</span>
            <span>SYSTEM_TIME: {new Date().toLocaleTimeString()}</span>
          </footer>

          {/* Corner Decorations */}
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00ff41]"></div>
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff41]"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00ff41]"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00ff41]"></div>
        </div>
      )}

      {/* Shutdown Screen */}
      {appState === AppState.SHUTDOWN && (
        <div className="flex flex-col items-center justify-center space-y-4">
          <Typewriter 
            text="SHUTTING DOWN ARCHIVE VAULT..." 
            speed={50} 
            onComplete={() => setTimeout(() => window.location.reload(), 2000)}
          />
          <div className="text-[10px] opacity-50">CONNECTION TERMINATED BY PEER.</div>
        </div>
      )}
    </div>
  );
};

export default App;
