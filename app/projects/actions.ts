"use server";

// Runs only on the server, never in the visitor's browser. The browser
// sends the PIN here; the details of a locked project are only sent back
// if it's right, so they can't be read from the page before unlocking.

import { timingSafeEqual } from "node:crypto";
import { findProject, type Project } from "@/content/projects";

export async function unlockProject(slug: string, pin: string): Promise<Project | null> {
  const project = findProject(slug);
  if (!project?.locked) return null;

  // The PIN is kept in a secret setting (.env.local here, and on Vercel),
  // never in the code, so nobody can find it on GitHub or in the page.
  const correctPin = process.env.PROJECTS_PIN;

  if (!correctPin || !samePin(pin, correctPin)) {
    // Wait a second before saying no, so guessing all the PINs takes a long time.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return null;
  }

  return project;
}

// Compares two PINs without giving away (by how long it takes) how many
// digits were right.
function samePin(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  return bufferA.length === bufferB.length && timingSafeEqual(bufferA, bufferB);
}
