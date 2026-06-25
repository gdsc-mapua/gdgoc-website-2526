"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { supabase } from "../../utils/supabase/client";
import OfficerModal, { Officer } from "../../(main)/components/OfficerModal"; // Adjust path if needed
import { useUser } from "../../(main)/components/UserProvider";
import { RoleBackgrounds, roleLayoutConfig, RoleColors } from "./components/AboutAssets";
import GoalCard from "./components/GoalCard";

const carouselImages = [
  "/about-us/carousel-1.jpg",
  "/about-us/carousel-2.jpg",
  "/about-us/carousel-3.jpg",
];

const formatName = (o: Officer) => {
  return `${o.first_name} ${o.middle_initial ? o.middle_initial + "." : ""} ${o.last_name} ${o.suffix || ""}`.trim().replace(/\s+/g, ' ');
};

export default function AboutPage() {
  const [current, setCurrent] = useState(0);
  const { isAdmin } = useUser();

  const [officers, setOfficers] = useState<Officer[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOfficer, setEditingOfficer] = useState<Officer | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedId(id);
  };

  const handleDrop = async (e: React.DragEvent, targetId: number, deptName: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;

    const deptMembers = officers
      .filter((o) => o.department === deptName)
      .sort((a, b) => (a.order_index || 0) - (b.order_index || 0));

    const draggedIdx = deptMembers.findIndex((o) => o.officer_id === draggedId);
    const targetIdx = deptMembers.findIndex((o) => o.officer_id === targetId);

    if (draggedIdx === -1 || targetIdx === -1) return;

    const newDeptMembers = [...deptMembers];
    const [draggedItem] = newDeptMembers.splice(draggedIdx, 1);
    newDeptMembers.splice(targetIdx, 0, draggedItem);

    const updatedMembers = newDeptMembers.map((member, index) => ({
      ...member,
      order_index: index,
    }));

    setOfficers((prev) =>
      prev.map((o) => {
        const updated = updatedMembers.find((u) => u.officer_id === o.officer_id);
        return updated ? updated : o;
      })
    );

    await Promise.all(
      updatedMembers.map((m) =>
        supabase
          .from("Officers")
          .update({ order_index: m.order_index })
          .eq("officer_id", m.officer_id)
      )
    );

    setDraggedId(null);
  };

  const fetchData = async () => {
    const { data: officersData, error: officersError } = await supabase.from('Officers').select('*');
    if (officersData) setOfficers(officersData);
    if (officersError) console.error("Error fetching officers:", officersError);
  };

  useEffect(() => {
    fetchData();

    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const goals = [
    { title: "Provide a platform for students", description: "Provide a platform for students to deepen their skills in Google technologies and software development." },
    { title: "Facilitate ideas and project sharing", description: "Facilitate ideas and project sharing on Google technologies to foster collaborative learning." },
    { title: "Organize events and activities", description: "Organize events and activities that build members' technical skills, support holistic growth, and contribute to community development." },
    { title: "Build connections with industry partners", description: "Build connections with industry partners to support mentorship, internship, career growth, and socially impactful engagement." },
  ];

  const teamDepartments = [
    { name: "Operations", bg: "bg-[#C3ECF6]" },
    { name: "Communications", bg: "bg-[#FFE7A5]" },
    { name: "Technology", bg: "bg-[#F8D8D8]" },
    { name: "Community Development", bg: "bg-[#CCF6C5]" }
  ];

  const openModal = (officer: Officer | null = null) => {
    setEditingOfficer(officer);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white text-black space-y-16 pt-32 pb-20 overflow-hidden">
      <div className="relative w-full max-w-[1321px] mx-auto h-[30rem] lg:h-[538px] mt-10 lg:mt-20 px-8 lg:px-12 mb-20 z-10">
        <div className="absolute top-[-50px] left-[50px] w-2/5 h-1/2 bg-[#EA4335] blur-[50px] opacity-100 -z-10 hidden md:block"></div>
        <div className="absolute top-[-50px] right-[50px] w-2/5 h-1/2 bg-[#4285F4] blur-[50px] opacity-100 -z-10 hidden md:block"></div>
        <div className="absolute bottom-[-50px] right-[50px] w-2/5 h-1/2 bg-[#34A853] blur-[50px] opacity-100 -z-10 hidden md:block"></div>
        <div className="absolute bottom-[-50px] left-[50px] w-2/5 h-1/2 bg-[#F9AB00] blur-[50px] opacity-100 -z-10 hidden md:block"></div>

        <div className="relative w-full h-full overflow-hidden rounded-[50px] border-4 border-black bg-white">
          {carouselImages.map((src, idx) => (
            <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ${idx === current ? "opacity-100" : "opacity-0"}`}>
              <Image src={src} alt={`carousel-${idx}`} fill sizes="(max-width: 1280px) 100vw, 1321px" className="object-cover" priority={idx === 0} />
            </div>
          ))}
        </div>

        <div className="absolute top-[65%] lg:top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center w-[90%] lg:w-max">
          <div className="w-full flex justify-start lg:pl-0 mb-[-12px] lg:mb-[-16px] z-30 relative left-[-10px] lg:left-[-5px]">
            <div className="bg-[#F9AB00] border-[3px] border-black rounded-[50px] px-5 py-2 lg:px-6 lg:py-3 shadow-md">
              <span className="font-['Albert_Sans'] font-semibold text-sm lg:text-[20px] text-black leading-tight">
                Google Developer Groups on Campus
              </span>
            </div>
          </div>

          <div className="bg-[#4285F4] border-[3px] border-black rounded-[50px] px-6 py-3 lg:px-10 lg:py-4 shadow-md z-20 w-full lg:w-auto flex justify-center text-center">
            <span className="font-['Albert_Sans'] font-light text-[18px] lg:text-[50px] text-white leading-tight tracking-wide whitespace-normal lg:whitespace-nowrap">
              Let&apos;s Build Greater Things, Together.
            </span>
          </div>

          <div className="w-full flex justify-end lg:pr-0 mt-[-12px] lg:mt-[-16px] z-30 relative right-[-10px] lg:right-[-5px]">
            <div className="bg-[#EA4335] border-[3px] border-black rounded-[50px] px-5 py-2 lg:px-6 lg:py-3 shadow-md">
              <span className="font-['Albert_Sans'] font-semibold text-sm lg:text-[24px] text-black leading-tight">
                Mapua University
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center px-8">
        <h1 className="text-4xl lg:text-6xl font-black mb-6">What is GDGoC – Mapua?</h1>
        <p className="text-gray-700 max-w-7xl mx-auto text-lg lg:text-2xl leading-relaxed">
          Google Developer Groups on Campus Mapúa University sees itself as a community of innovators who are motivated on using innovation, and Google technologies as a platform to provide solutions and solve challenges for the community and the holistic development of its community.
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-8">
        <span className="absolute top-0 right-8 transform -translate-y-1/2 z-10">
          <div className="bg-yellow-400 text-black px-10 py-3 rounded-full border-4 border-black font-bold text-2xl">Vision</div>
        </span>
        <div className="bg-[#FFE7A5] border-4 border-black rounded-[50px] p-12 lg:p-16">
          <p className="text-center text-xl lg:text-3xl leading-relaxed font-medium">
            Google Developer Groups on Campus Mapúa University sees itself as a community of innovators who are motivated on using innovation, and Google technologies as a platform to provide solutions and solve challenges for the community and the holistic development of its community.
          </p>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-8">
        <span className="absolute top-0 left-8 transform -translate-y-1/2 z-10">
          <div className="bg-blue-500 text-white px-10 py-3 rounded-full border-4 border-black font-bold text-2xl">Mission</div>
        </span>
        <div className="flex flex-col lg:flex-row items-center gap-12 bg-white border-4 border-black rounded-[50px] p-8 lg:p-12">
          <div className="lg:w-1/2 w-full h-80 relative rounded-3xl overflow-hidden border-4 border-black">
            <Image src="/about-us/gdg-members.jpg" alt="GDG members" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="lg:w-1/2 text-xl lg:text-2xl font-bold space-y-6">
            <p>Equip individuals through education in technology and programming;</p>
            <p>Promote the holistic development and the well-being of its members;</p>
            <p>Inspire innovation and a problem-solving mindset;</p>
            <p className="font-normal text-lg lg:text-xl">Nurture the ability to develop meaningful technological solutions that benefit the society; and Harness technology to uplift communities.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12 relative">
          <div className="inline-block bg-gray-200 px-12 py-4 rounded-full border-4 border-black font-bold text-3xl">Goals</div>
        </div>
        <p className="text-center mb-12 max-w-7xl mx-auto text-xl lg:text-2xl leading-relaxed font-medium">
          The goal of the organization is to foster a collaborative and dynamic community among Mapúa University students who share a keen interest in Google Technologies, software development, innovation, community development, and related fields. The organization aims to:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {goals.map((g, i) => {
            const bgColors = ["bg-[#EA4335]", "bg-[#4285F4]", "bg-[#34A853]", "bg-[#F9AB00]"];
            const icons = ["🧠", "🤝", "🧑‍💻", "⚙️"];
            return <GoalCard key={i} icon={icons[i]} title={g.title} description={g.description} bgColor={bgColors[i]} />;
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 pt-20">
        <div className="flex flex-col lg:flex-row justify-between items-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black text-center lg:text-left">Wanna Meet the Team?</h2>

          {isAdmin && (
            <button
              onClick={() => openModal(null)}
              className="mt-6 lg:mt-0 px-6 py-3 bg-blue-500 text-white font-bold text-xl rounded-xl border-4 border-black hover:bg-blue-600 transition"
            >
              + Add New Team Member
            </button>
          )}
        </div>

        <div className="flex flex-col mb-24 max-w-7xl mx-auto w-full">
          {[
            "Chief Executives Officer",
            "Chief Operations Officer",
            "Chief Communications Officer",
            "Chief Technology Officer",
            "Chief Community Development Officer"
          ].map((roleName) => {

            const exec = officers.find(o => o.position === roleName && o.department === "Chief Officers");
            const config = roleLayoutConfig[roleName];

            return (
              <div
                key={roleName}
                className={`relative w-full flex items-center justify-center ${config.zIndex} ${config.margin}`}
              >
                <div className="hidden md:block w-full relative">
                  {RoleBackgrounds[roleName]}
                </div>

                <div className={`md:hidden w-full ${RoleColors[roleName]} border-[3px] border-black rounded-[30px] p-6 flex flex-col items-center justify-center gap-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]`}>
                  <div className="w-40 aspect-[4/5] relative rounded-[20px] overflow-hidden border-2 border-black flex-shrink-0 bg-white flex items-center justify-center shadow-sm">
                    {exec?.image ? (
                      <Image src={exec.image} alt={exec.first_name} fill className="object-cover" />
                    ) : (
                      <span className="text-gray-400 font-bold text-xs">No Photo</span>
                    )}
                  </div>
                  <div className="text-center w-full">
                    <h3 className="text-2xl font-extrabold mb-1 text-black">{roleName}</h3>
                    <p className="text-lg font-bold text-[#2A2B3A] uppercase">
                      {exec ? formatName(exec) : "To Be Announced"}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    onClick={() => openModal(exec || { first_name: "", last_name: "", middle_initial: "", suffix: "", position: roleName, department: "Chief Officers", image: "" })}
                    className="absolute top-[15%] left-[8%] bg-white border-2 border-black rounded-full w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center text-xl lg:text-2xl font-bold hover:bg-gray-200 z-50 shadow-sm"
                  >
                    ⋮
                  </button>
                )}

                <div className={`hidden md:flex absolute inset-0 items-center justify-between w-full h-full z-20 pointer-events-none ${config.padding} gap-4 lg:gap-8`}>
                  {config.isRight ? (
                    <>
                      <div className="flex-1 text-right pointer-events-auto">
                        <h3 className="text-lg md:text-3xl lg:text-4xl leading-tight font-extrabold mb-1 lg:mb-2 text-black">{roleName}</h3>
                        <p className="text-xs md:text-lg lg:text-2xl font-bold text-[#2A2B3A] uppercase">
                          {exec ? formatName(exec) : "To Be Announced"}
                        </p>
                      </div>

                      <div className={`${config.imageHeight} aspect-[4/5] relative rounded-[15px] lg:rounded-[25px] overflow-hidden border-2 lg:border-[3px] border-black flex-shrink-0 bg-white flex items-center justify-center shadow-sm pointer-events-auto`}>
                        {exec?.image ? (
                          <Image src={exec.image} alt={exec.first_name} fill className="object-cover" />
                        ) : (
                          <span className="text-gray-400 font-bold text-xs lg:text-base">No Photo</span>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`${config.imageHeight} aspect-[4/5] relative rounded-[15px] lg:rounded-[25px] overflow-hidden border-2 lg:border-[3px] border-black flex-shrink-0 bg-white flex items-center justify-center shadow-sm pointer-events-auto`}>
                        {exec?.image ? (
                          <Image src={exec.image} alt={exec.first_name} fill className="object-cover" />
                        ) : (
                          <span className="text-gray-400 font-bold text-xs lg:text-base">No Photo</span>
                        )}
                      </div>

                      <div className="flex-1 text-left pointer-events-auto">
                        <h3 className="text-lg md:text-3xl lg:text-4xl leading-tight font-extrabold mb-1 lg:mb-2 text-black">{roleName}</h3>
                        <p className="text-xs md:text-lg lg:text-2xl font-bold text-[#2A2B3A] uppercase">
                          {exec ? formatName(exec) : "To Be Announced"}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-16">
          {teamDepartments.map((dept, deptIndex) => {
            const deptOfficers = officers
              .filter(o => o.department === dept.name)
              .sort((a, b) => (a.order_index || 0) - (b.order_index || 0));

            return (
              <div key={deptIndex} className="w-full">
                <h3 className="text-4xl font-bold mb-8 pl-4">{dept.name} Team</h3>

                {deptOfficers.length === 0 ? (
                  <div className="px-4 py-8 border-4 border-dashed border-gray-300 rounded-[30px] text-center text-gray-500 font-bold text-xl">
                    No members added to the {dept.name} team yet.
                  </div>
                ) : (
                  <div className="flex overflow-x-auto pb-8 gap-6 px-4 snap-x items-center">
                    {deptOfficers.map((member) => (
                      <div
                        key={member.officer_id}
                        draggable={isAdmin}
                        onDragStart={(e) => member.officer_id && handleDragStart(e, member.officer_id)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => member.officer_id && handleDrop(e, member.officer_id, dept.name)}
                        className={`relative snap-start flex-shrink-0 w-80 lg:w-96 h-[550px] flex flex-col p-6 ${dept.bg} border-4 border-black rounded-[50px] ${isAdmin ? 'cursor-grab active:cursor-grabbing' : ''}`}
                      >
                        {isAdmin && (
                          <button
                            onClick={() => openModal(member)}
                            className="absolute top-6 right-6 bg-white border-2 border-black rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 z-20"
                          >
                            ⋮
                          </button>
                        )}

                        <div className="w-full h-[75%] relative rounded-[25px] overflow-hidden border-2 border-black bg-white flex items-center justify-center pointer-events-none">
                          {member.image ? (
                            <Image src={member.image} alt={member.first_name} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover" />
                          ) : (
                            <span className="text-gray-400 font-bold">No Photo</span>
                          )}
                        </div>

                        <div className="w-full h-[25%] flex flex-col items-center justify-center text-center px-2 pointer-events-none">
                          <p className="text-lg lg:text-xl font-bold mb-1 line-clamp-2 leading-tight text-gray-800">{member.position}</p>
                          <p className="text-xl lg:text-2xl line-clamp-2 leading-tight px-1">{formatName(member)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      <OfficerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRefresh={fetchData}
        existingOfficer={editingOfficer}
      />
    </div>
  );
}