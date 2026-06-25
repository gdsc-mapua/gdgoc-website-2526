"use client";
import { supabase } from "../../utils/supabase/client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "../../styles/login.css";

export default function SignUpPage() {
  
  const router = useRouter();
  
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [campus, setCampus] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [gdgId, setGdgId] = useState("");
  
    const handleSignUp = async(e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setError("");
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }

      if (password.length < 8) {
        setError("Password must be at least 8 characters long");
        setLoading(false);
        return;
      }

      // Require at least one letter and one digit for stronger passwords
      if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
        setError("Password must contain at least one letter and one number");
        setLoading(false);
        return;
      }

      if (firstName.trim().length === 0 || lastName.trim().length === 0) {
        setError("First and last name are required");
        setLoading(false);
        return;
      }

      if (firstName.length > 50 || lastName.length > 50) {
        setError("Name must be 50 characters or less");
        setLoading(false);
        return;
      }

      if (!/^\d{5}$/.test(gdgId)) {
        setError("GDG-ID must be a 5-digit number (e.g. 25001)");
        setLoading(false);
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      
      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      const user = data.user;
      if(!user){
        setError("User creation failed");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          first_name: firstName,
          last_name: lastName,
          gdg_id: gdgId,
          email: email,
          campus: campus,
        }),
      });

      if (!res.ok) {
        const { error: dbError } = await res.json();
        setError(dbError || "Failed to create user profile");
        setLoading(false);
        return;
      }
        
      router.refresh();
      router.push("/login");

    };



return(
  <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 pt-24 pb-20">
  <div className="relative w-full max-w-[578px] min-h-[660px] bg-white rounded-[35px] border-5 border-black p-4 sm:p-8 flex flex-col justify-center">

  {/* SVG background with margin inside */}
  <div className="absolute inset-4 hidden sm:block"> {/* inset-4 = margin around SVG */}
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 499 614"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M142.968 67.4091H22.5C11.4543 67.4091 2.5 76.3634 2.5 87.4091V591.5C2.5 602.546 11.4543 611.5 22.5 611.5H424.721C435.767 611.5 444.721 602.546 444.721 591.5V540.5C444.721 529.454 453.675 520.5 464.721 520.5H476.5C487.546 520.5 496.5 511.546 496.5 500.5V22.5C496.5 11.4543 487.546 2.5 476.5 2.5H182.968C171.923 2.5 162.968 11.4543 162.968 22.5V47.4091C162.968 58.4548 154.014 67.4091 142.968 67.4091Z" 
        fill="#B7B7B7" 
        stroke="black" 
        strokeWidth="5"
        />
    </svg>
    
    <div className="relative z-10 flex flex-col justify-center h-full p-8">
    <p className="text-4xl mb-1 mr-5 text-black text-right">
      Sign up
    </p>

    <form onSubmit={handleSignUp} className="space-y-2">

    <div className="w-full flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mt-10">

    
      <input
        type="text"
        required
        maxLength={50}
        className="w-full flex-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        type="text"
        required
        maxLength={50}
        className="w-full flex-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
  </div>
      <input
        type="number"
        required
        maxLength={5}
        className="w-full mt-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black no-spinner"
        placeholder="GDG-ID (e.g. 25001)"
        value={gdgId}
        onChange={(e) => setGdgId(e.target.value)}
      />



      <input
        type="email"
        required
        className="w-full mt-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select
        required
        className="w-full mt-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        value={campus}
        onChange={(e) => setCampus(e.target.value)}
      >
        <option value="" disabled hidden>
          Campus
        </option>
        <option value="intramuros">Intramuros</option>
        <option value="makati">Makati</option>
      </select>

      <input
        type="password"
        required
        maxLength={128}
        className="w-full mt-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        required
        maxLength={128}
        className="w-full mt-1 px-4 py-2 border-5 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-500 text-black"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="block mx-auto my-5 px-12 py-2 geist-sans border-5 border-black bg-[#3f3f3f] text-white text-lg rounded-lg hover:opacity-80 transition font-medium disabled:opacity-50"
      >
        {loading ? "Signing up..." : "Sign up"}
      </button>
    </form>

    <div className="mt-2 text-center text-sm">
      <span className="text-gray-500">Already a member :) </span>
      <a
        href="/login"
        className="text-blue-600 font-medium hover:underline"
      >
        Login
      </a>
    </div>
  </div>

  </div>
</div>
</div>
    )
}