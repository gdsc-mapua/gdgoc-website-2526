import { ReactNode } from "react";
import NavBar from "./components/NavBar";
import { UserProvider } from "./components/UserProvider";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <UserProvider>
      <NavBar />
      {children}
    </UserProvider>
  );
}
