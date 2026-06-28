import React from "react";
import "./App.css";
import Mainlayout from "./Layout/Mainlayout";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div>
      <div className="bg-slate-50 min-h-screen ">
        <Mainlayout />
        <Toaster />
      </div>
    </div>
  );
}
