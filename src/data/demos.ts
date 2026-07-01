/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DemoWebsite } from '../types';

export const DEMO_WEBSITES: DemoWebsite[] = [
  {
    id: 'demo-valentine',
    title: 'Valentine & Proposal Express',
    category: 'valentine',
    description: 'A deeply romantic proposal website featuring custom background tracks, a responsive message card, floating hearts, and an interactive runaway "No" button that leads to high-energy confetti celebrations.',
    screenshotUrl: '💖',
    hearts: 1420,
    tags: ['Romantic', 'Interactive No-Button', 'Confetti Ticker', 'Background Audio']
  },
  {
    id: 'demo-birthday',
    title: 'Virtual Cake & Wish Scrapbook',
    category: 'birthday',
    description: 'An engaging, colorful birthday experience where recipients can blow out digital candles, open mystery gift packages, and read slides of warm letters and photographic milestones.',
    screenshotUrl: '🎂',
    hearts: 948,
    tags: ['Blowable Candles', 'Gift Reveal', 'Confetti', 'Photo Slider']
  },
  {
    id: 'demo-anniversary',
    title: 'Eternal Journey Timeline',
    category: 'anniversary',
    description: 'A luxurious dark-themed website detailing relationship milestones, a ticking live countdown tracking years down to the split-second, and a built-in Chemistry Matcher.',
    screenshotUrl: '🌹',
    hearts: 1210,
    tags: ['Milestone Timeline', 'Love Clock', 'Chemistry Matcher', 'Neon Slate']
  }
];
