/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  year: string;
  imageUrl: string;
  externalUrl?: string;
  color?: string;
  youtubeId?: string;
  description?: string;
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface CaptionThreshold {
  startProgress: number; // 0 to 1 progress trigger
  endProgress: number;   // 0 to 1 progress trigger
  title: string;
  heading: string;
  paragraph: string;
}

// Configuration Constants for the Image Scroll Sequence
export const FRAME_COUNT = 150;

/**
 * Returns the zero-padded filepath for any frame index in the sequence.
 * Range is 1 to FRAME_COUNT.
 */
export function getFramePath(index: number): string {
  const paddedIndex = String(index).padStart(4, "0");
  return `/sequence/frame_${paddedIndex}.jpg`;
}
