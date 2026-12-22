import { bind, play } from "@anaarsonist/ruido";

bind();

// General utility to play sound through ruido
export default async function playSound(soundType: string): Promise<void> {
  play(`${soundType}`, { emphasis: "subtle" });
}
