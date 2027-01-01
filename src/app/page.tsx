"use client";
import Navbar from "./components/navbar";
import Landing from "./components/landing";
import About from "./components/about";
import Contributions from "./components/contributions";
import Profile from "./components/profile";
import Projects from "./components/projects";
import Stack from "./components/stack";
import Connect from "./components/connect";
import CommandMenu from "./components/terminal";
import Experiments from "./components/experiments";

export default function Home() {
  return (
    <>
      <CommandMenu />
      <Navbar />
      <main className="pt-12">
        <Landing />
        <Profile />
        <Contributions />
        <About />
        <Stack />
        <Experiments />
        <Projects />
        <Connect />
      </main>
    </>
  );
}
