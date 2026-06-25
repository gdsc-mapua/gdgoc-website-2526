"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useUser } from "@/app/(main)/components/UserProvider";
import { EventItem, EditScope } from "./components/types";
import EventEditorModal from "./components/EventEditorModal";

const EVENTS_DEMO_STORAGE_KEY = "gdgoc-events-demo-v1";

const initialPreviousEvents: EventItem[] = [
  {
    id: 0,
    title: "GDGoC MU's Google Sync",
    desc: "Our official Onboarding Session! Welcome to the new batch of developers. Join us as we explore the exciting path ahead for GDGoC Mapúa University, connecting and growing our campus network. We had amazing seminars, team-building exercises, and introduced everyone to the core Google Dev technologies we'll be using this year.",
    image: "/events/sync-2.jpg",
    date: "February 21, 2026",
  },
  {
    id: 1,
    title: "BX AI Tukod",
    desc: "Innovation in Progress: An exploration into AI technologies. Students gathered to witness the power of modern machine learning models, training pipelines, and real-world deployment scenarios. We had an exclusive look at how AI is shaping the future of web development and software engineering overall.",
    image: "/events/tukod-1.jpg",
    date: "Recent Event",
  },
  {
    id: 2,
    title: "BX AI Workshops",
    desc: "Following our Tukod event, we launched deep-dive hands-on workshops where members built their own generative AI integrations to live applications. Huge thanks to everyone who participated and made it a memorable coding weekend!",
    image: "/events/tukod-2.jpg",
    date: "Recent Event",
  },
];

const defaultCurrentEvent: EventItem = {
  id: 999,
  title: "Something Big is Coming",
  desc:
    "We're cooking up something exciting for the GDGoC Mapua community! Our next event is still in the works - expect workshops, hands-on sessions, and unforgettable moments with your fellow Ka-Devs. Keep an eye on our announcements and make sure you don't miss out. See you there!",
  image: "/events/coverpage.png",
  date: "Coming Soon",
};

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const { user, isAdmin, loading: userLoading } = useUser();
  const [currentEvent, setCurrentEvent] = useState<EventItem>(defaultCurrentEvent);
  const [previousEvents, setPreviousEvents] = useState<EventItem[]>(initialPreviousEvents);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editScope, setEditScope] = useState<EditScope>("current");
  const [editForm, setEditForm] = useState({
    title: "",
    desc: "",
    date: "",
    image: "",
  });

  const activePreviousEvent = useMemo(
    () => previousEvents[activeTab] ?? previousEvents[0],
    [activeTab, previousEvents]
  );

  function getStorageKey(userId?: string) {
    return userId ? `gdgoc-events-demo-v1-${userId}` : EVENTS_DEMO_STORAGE_KEY;
  }

  function persistEventsDraft(current: EventItem, previous: EventItem[]) {
    const key = getStorageKey(user?.id);
    localStorage.setItem(
      key,
      JSON.stringify({ currentEvent: current, previousEvents: previous })
    );
  }

  useEffect(() => {
    const saved = localStorage.getItem(getStorageKey(user?.id));
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved) as {
        currentEvent?: EventItem;
        previousEvents?: EventItem[];
      };

      if (parsed.currentEvent) {
        setCurrentEvent(parsed.currentEvent);
      }

      if (Array.isArray(parsed.previousEvents) && parsed.previousEvents.length > 0) {
        setPreviousEvents(parsed.previousEvents);
      }
    } catch {
      localStorage.removeItem(getStorageKey(user?.id));
    }
  }, [user?.id]);

  function openEditor(scope: EditScope) {
    if (!isAdmin) return;
    const source = scope === "current" ? currentEvent : activePreviousEvent;
    if (!source) return;

    setEditScope(scope);
    setEditForm({
      title: source.title,
      desc: source.desc,
      date: source.date,
      image: source.image,
    });
    setIsEditorOpen(true);
  }

  function saveEventChanges() {
    let nextCurrentEvent = currentEvent;
    let nextPreviousEvents = previousEvents;

    if (editScope === "current") {
      nextCurrentEvent = { ...currentEvent, ...editForm };
      setCurrentEvent(nextCurrentEvent);
    } else {
      nextPreviousEvents = previousEvents.map((event, index) =>
        index === activeTab ? { ...event, ...editForm } : event
      );
      setPreviousEvents(nextPreviousEvents);
    }

    persistEventsDraft(nextCurrentEvent, nextPreviousEvents);

    setIsEditorOpen(false);
  }

  function resetDemoContent() {
    setCurrentEvent(defaultCurrentEvent);
    setPreviousEvents(initialPreviousEvents);
    localStorage.removeItem(getStorageKey(user?.id));
    setIsEditorOpen(false);
  }

  return (
    <main className="min-h-screen bg-white text-black pb-20">
      <div className="mx-auto max-w-7xl px-8 pt-28 md:pt-32">
        {!userLoading && isAdmin && (
          <div className="mb-8 flex items-center justify-end">
            <span className="rounded-full border border-black bg-[#FABC04] px-4 py-1 text-xs font-bold uppercase tracking-wide text-black">
              Admin Mode
            </span>
          </div>
        )}
        
        <div className="w-full flex justify-center mb-16 sm:mb-20 px-4">
          <div className="relative w-full max-w-[1091px] mt-12 aspect-[1091/525]">
            <div className="absolute inset-0 z-0">
              <Image 
                src="/events/Union.png" 
                alt="Events Hero Graphic" 
                fill
                className="object-contain" 
                priority 
              />
            </div>
            <h1 className="absolute right-[0%] md:right-[-10.5%] top-[0%] md:top-[3.1%] z-20 text-[28px] sm:text-[44px] md:text-[64px] font-black leading-none flex items-center tracking-tight">
              <span className="text-[#EA4335] [-webkit-text-stroke:2px_black] md:[-webkit-text-stroke:3px_black] mr-1" style={{ paintOrder: 'stroke fill' }}>&#123;</span>
              <span className="text-black inline-block">Events</span>
              <span className="text-[#EA4335] [-webkit-text-stroke:2px_black] md:[-webkit-text-stroke:3px_black] ml-1" style={{ paintOrder: 'stroke fill' }}>&#125;</span>
            </h1>
            <div className="absolute left-[0%] md:left-[-8.5%] bottom-[-5%] md:bottom-[-10%] flex z-10">
              <div className="w-[34px] h-[34px] sm:w-[58px] sm:h-[58px] md:w-[92px] md:h-[92px] bg-[#FABC04] rounded-full border-[2px] md:border-[3px] border-black"></div>
              <div className="w-[34px] h-[34px] sm:w-[58px] sm:h-[58px] md:w-[92px] md:h-[92px] bg-[#FABC04] rounded-full border-[2px] md:border-[3px] border-black -ml-[3px]"></div>
              <div className="w-[34px] h-[34px] sm:w-[58px] sm:h-[58px] md:w-[92px] md:h-[92px] bg-[#FABC04] rounded-full border-[2px] md:border-[3px] border-black -ml-[3px]"></div>
            </div>
          </div>
        </div>

        <section className="mb-16 sm:mb-20">
          <h2 className="mb-8 text-4xl font-black leading-tight tracking-tight text-black sm:text-[54px]">
            What to expect?
          </h2>
          <div className="max-w-5xl space-y-5 text-lg font-normal leading-relaxed text-gray-700 sm:text-[24px]">
            <p>
              At Google Developer Groups on Campus Mapua University, students grow 
              to be innovators through technological solutions.
            </p>
            <p>
              GDGoC hosts seminars, hackathons, and other student gatherings that 
              develop the skills of its members with Google technologies and platforms.
            </p>
            <p>
              See you there, Ka-Devs!
            </p>
          </div>
        </section>

        <section className="mb-16 sm:mb-20">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-4xl font-black tracking-tight text-black leading-tight sm:text-[54px]">
              Current Events
            </h2>
            {!userLoading && isAdmin && (
              <button
                type="button"
                onClick={() => openEditor("current")}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold hover:bg-zinc-100"
              >
                Edit Current
              </button>
            )}
          </div>
          
          <div className="relative w-full aspect-[1.3/1] sm:aspect-[2/1] border-[3px] border-black rounded-[2rem] bg-[#FAEDC6] overflow-visible shadow-[0px_4px_4px_rgba(0,0,0,0.1)] flex items-center justify-center">
            <div className="absolute top-5 sm:top-8 left-6 sm:left-8 flex gap-3 sm:gap-4 z-0">
                <div className="w-12 h-12 sm:w-[72px] sm:h-[72px] rounded-full bg-[#67C373] shadow-[inset_-2px_-4px_6px_rgba(0,0,0,0.1),_2px_4px_4px_rgba(0,0,0,0.15)] opacity-95 border-b border-r border-[#53a55e]"></div>
                <div className="w-12 h-12 sm:w-[72px] sm:h-[72px] rounded-full bg-[#67C373] shadow-[inset_-2px_-4px_6px_rgba(0,0,0,0.1),_2px_4px_4px_rgba(0,0,0,0.15)] opacity-95 border-b border-r border-[#53a55e]"></div>
                <div className="w-12 h-12 sm:w-[72px] sm:h-[72px] rounded-full bg-[#67C373] shadow-[inset_-2px_-4px_6px_rgba(0,0,0,0.1),_2px_4px_4px_rgba(0,0,0,0.15)] opacity-95 border-b border-r border-[#53a55e]"></div>
            </div>

            <div className="absolute bottom-0 left-6 sm:left-12 w-20 sm:w-32 h-[120px] sm:h-[180px] bg-[#709DF2] shadow-[3px_3px_5px_rgba(0,0,0,0.2)] rounded-t-2xl z-0 border border-[#5281d6]"></div>
            <div className="absolute bottom-0 left-16 sm:left-32 w-28 sm:w-48 h-14 sm:h-[80px] bg-[#709DF2] shadow-[3px_3px_5px_rgba(0,0,0,0.2)] rounded-tr-3xl z-0 border-t border-r border-[#5281d6]"></div>
            <div className="absolute bottom-16 sm:bottom-28 left-20 sm:left-40 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#709DF2] shadow-[2px_2px_4px_rgba(0,0,0,0.2)] border border-[#5281d6] z-10"></div>

            <div className="absolute top-0 right-16 sm:right-[120px] w-[80px] sm:w-[140px] h-12 sm:h-20 bg-[#EFBD46] shadow-[0_4px_4px_rgba(0,0,0,0.15)] rounded-b-2xl z-0 border-b border-x border-[#co9838]"></div>
            <div className="absolute top-0 right-[120px] sm:right-[240px] w-12 sm:w-24 h-6 sm:h-8 bg-[#EFBD46] shadow-[0_4px_4px_rgba(0,0,0,0.15)] rounded-b-xl z-0 border-b border-x border-[#co9838]"></div>

            <div className="absolute bottom-[-2px] right-12 sm:right-24 flex gap-4 sm:gap-6 z-0">
                 <div className="w-[50px] h-[80px] sm:w-[70px] sm:h-[120px] bg-[#D27E70] transform skew-x-[-25deg] shadow-[2px_4px_6px_rgba(0,0,0,0.25)] border-l-[1px] border-[#b06a5e] border-t border-r rounded-sm overflow-hidden"></div>
                 <div className="w-[50px] h-[80px] sm:w-[70px] sm:h-[120px] bg-[#D27E70] transform skew-x-[-25deg] shadow-[2px_4px_6px_rgba(0,0,0,0.25)] border-l-[1px] border-[#b06a5e] border-t border-r rounded-sm overflow-hidden"></div>
            </div>

            <div className="relative z-10 text-center px-4 w-full h-full flex flex-col items-center justify-center">
                 <h3 className="mt-4 text-[36px] font-bold tracking-tight text-black sm:text-[48px] md:text-[56px]">
                   {currentEvent.title}
               </h3>
               <p className="mt-3 rounded-full bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
                 {currentEvent.date}
               </p>
            </div>
            
            <div className="absolute -bottom-5 sm:-bottom-7 left-4 sm:left-12 z-20">
              <button className="bg-[#4285F4] text-white px-8 sm:px-10 py-3 sm:py-3.5 rounded-full border-[3px] border-black font-extrabold text-[18px] sm:text-[22px] shadow-none hover:scale-[1.02] hover:shadow-[3px_4px_0px_rgba(0,0,0,1)] transition-all">
                  Register
              </button>
            </div>
          </div>

          <div className="mt-12 max-w-[95%] text-base font-normal leading-relaxed tracking-tight text-gray-700 sm:text-lg lg:text-2xl">
            <p>
              {currentEvent.desc}
            </p>
          </div>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-4xl font-black tracking-tight text-black leading-tight sm:text-[54px]">
              Previous Events
            </h2>
            {!userLoading && isAdmin && (
              <button
                type="button"
                onClick={() => openEditor("previous")}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold hover:bg-zinc-100"
              >
                Edit Selected
              </button>
            )}
          </div>
          
          <div className="flex gap-3 sm:gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
             {previousEvents.map((event, idx) => (
                <button 
                  key={event.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 sm:px-6 py-1.5 sm:py-2 rounded-full text-black font-bold text-[14px] sm:text-[15px] whitespace-nowrap transition-colors
                    ${activeTab === idx ? 'bg-[#CBEBCD] border border-[#a2d8a5]' : 'bg-[#E0E0E0] hover:bg-[#d6d6d6]'}`}
                >
                  Event {idx + 1}
                </button>
             ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-20">
              <div className="relative w-full aspect-square md:aspect-[1/1] rounded-[2rem] border-[3px] border-black overflow-hidden shadow-[4px_4px_0px_rgba(0,0,0,1)] bg-white p-3">
                  <div className="relative w-full h-full rounded-[1.4rem] overflow-hidden">
                    <Image 
                      src={activePreviousEvent?.image || "/events/coverpage.png"} 
                      alt={activePreviousEvent?.title || "Previous Event"} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
              </div>

              <div className="relative w-full flex flex-col pt-8 sm:pt-10 min-h-[350px]">
                 <div className="absolute top-0 left-0 w-[55%] sm:w-[50%] h-12 sm:h-[50px] bg-[#FCEEB5] border-[3px] border-black border-b-0 rounded-t-2xl z-20 flex items-center px-6">
                        <h4 className="mt-2 text-[16px] font-bold leading-tight text-black sm:text-[18px]">{activePreviousEvent?.title || `Event ${activeTab + 1}`}</h4>
                 </div>
                 
                 <div className="flex-1 bg-[#FCEEB5] border-[3px] border-black rounded-[2rem] rounded-tl-none p-6 sm:p-8 z-10 relative shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col justify-start overflow-hidden">
                    <div className="absolute top-[-3px] left-0 w-[calc(55%-3px)] sm:w-[calc(50%-3px)] h-[6px] bg-[#FCEEB5] z-10"></div>
                    
                    <p className="relative z-30 mt-2 text-justify text-[15px] font-normal leading-relaxed tracking-tight text-gray-700 sm:text-[17px] lg:text-xl">
                      {activePreviousEvent?.date && (
                        <span className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-black">
                          {activePreviousEvent.date}
                        </span>
                      )}
                      <span className="block">{activePreviousEvent?.desc || "No description available."}</span>
                    </p>
                 </div>
              </div>
          </div>
        </section>

      </div>

      <EventEditorModal
        isEditorOpen={isEditorOpen}
        isAdmin={isAdmin}
        editScope={editScope}
        activeTab={activeTab}
        editForm={editForm}
        setEditForm={setEditForm}
        resetDemoContent={resetDemoContent}
        setIsEditorOpen={setIsEditorOpen}
        saveEventChanges={saveEventChanges}
      />
    </main>
  );
}
