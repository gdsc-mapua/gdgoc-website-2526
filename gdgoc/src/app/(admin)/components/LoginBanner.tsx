"use client";
import { supabase } from "../../utils/supabase/client";
import { useEffect, useState } from "react";


export default function LoginBanner() {
  const [visible, setVisible] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("User");

  useEffect(() => {

    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) return;
       
      const { data: profile } = await supabase
        .from("Users")
        .select("first_name, last_name, is_admin")
        .eq("user_id", user.id)
        .single();

      if (profile) {
        setName(profile.first_name + " " + profile.last_name || "User");
        setRole(profile.is_admin ? "Admin" : "User");
        setVisible(true);
        setTimeout(() => {
          setVisible(false);
        }, 3000); 
      }
    };

    getUser();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-200 border-2 border-black px-6 py-2 rounded-lg shadow-lg font-semibold text-black">
      Logged in as <span className="font-bold">{name}</span> ({role})
    </div>
  );
}