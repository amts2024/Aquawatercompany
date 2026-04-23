import HomePage from "@/components/Home";
import { JSX } from "react";

export default function Home(): JSX.Element {
  return (
    <div className="flex flex-col min-h-screen bg-blue-200 font-sans">
      <HomePage />
    </div>
  );
}