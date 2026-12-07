import { ArrowRightIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import {
  SectionDivider,
  SectionHeader,
  SectionWrapper,
} from "../elements/compstruct";
import Link from "next/link";
import { Icon } from "@iconify/react";

type Tech = { name: string; icon?: string; dark?: boolean };

const projects: {
  img: string;
  w: number;
  h: number;
  title: string;
  description: string;
  tech: Tech[];
  link: string;
  demo?: string;
}[] = [
  {
    img: "/projects/aletheia.jpg",
    w: 687,
    h: 1031,
    title: "Aletheia",
    description:
      "Conversational AI platform built on LangGraph and Groq, with a Next.js frontend and a FastAPI backend.",
    tech: [
      { name: "Next.js", icon: "logos:nextjs-icon" },
      { name: "FastAPI", icon: "logos:fastapi-icon" },
      { name: "LangGraph", icon: "thesvg-color:langgraph" },
      { name: "PostgreSQL", icon: "logos:postgresql" },
    ],
    link: "https://github.com/ayush9h/aletheia",
    demo: "https://www.ayuar.dev/aletheia",
  },
  {
    img: "/projects/finance-mcp.jpg",
    w: 2400,
    h: 960,
    title: "Finance MCP",
    description:
      "MCP server for finance teams that scrapes links and reports from the investor pages of listed companies.",
    tech: [
      { name: "TypeScript", icon: "logos:typescript-icon" },
      { name: "Go", icon: "logos:gopher" },
      { name: "MCP", icon: "bxl:mcp" },
    ],
    link: "https://github.com/ayush9h/finance-mcp",
    demo: "https://financemcp-theta.vercel.app/",
  },
];

const pill =
  "flex items-center gap-1 rounded-lg border border-stone-200 dark:border-stone-800 px-2.5 py-1 font-mont text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900";

export default function Projects() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="Projects" id="projects" />
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {projects.map((item, i) => (
            <div
              key={item.title}
              className={`flex flex-col gap-3 p-4 border-b border-stone-200/50 dark:border-stone-900 ${i % 2 === 0 ? "md:border-r" : ""}`}
            >
              <Image
                alt={item.title}
                src={item.img}
                width={item.w}
                height={item.h}
                quality={90}
                sizes="(max-width: 768px) 92vw, 34vw"
                className="w-full aspect-[16/10] object-cover rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950"
              />

              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mont text-xl font-semibold text-stone-900 dark:text-stone-100">
                  {item.title}
                </h2>
                <div className="flex gap-2">
                  {item.demo && (
                    <a href={item.demo} target="_blank" rel="noopener noreferrer" className={pill}>
                      Live
                    </a>
                  )}
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className={pill}>
                    <Icon icon="mdi:github" aria-hidden="true" className="h-4 w-4" />
                    Code
                  </a>
                </div>
              </div>

              <p title={item.description} className="truncate font-mont text-sm text-stone-500 dark:text-stone-400">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tech.map((t) => (
                  <span
                    key={t.name}
                    className="flex items-center gap-1.5 rounded-lg bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-1 font-mont text-xs text-stone-600 dark:text-stone-300"
                  >
                    {t.icon && (
                      <Icon
                        icon={t.icon}
                        aria-hidden="true"
                        className={`h-3.5 w-auto max-w-[2.75rem] shrink-0 ${t.dark ? "dark:brightness-0 dark:invert" : ""}`}
                      />
                    )}
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-4">
          <Link
            href="https://github.com/ayush9h"
            target="_blank"
            className="flex items-center gap-2 rounded-lg bg-stone-900 dark:bg-stone-100 px-4 py-2 font-mont text-sm text-stone-100 dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-stone-300"
          >
            See all projects
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>

      <SectionDivider />
    </>
  );
}
