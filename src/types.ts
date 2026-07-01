/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EventType = 'valentine' | 'proposal' | 'birthday' | 'anniversary' | 'apology' | 'custom';

export interface Order {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  eventType: EventType;
  targetName: string;
  prompt: string;
  musicUrl?: string;
  referenceUtr: string;
  amount: number;
  status: 'pending' | 'designing' | 'development' | 'live' | 'completed' | 'cancelled';
  createdAt: string;
  liveUrl?: string;
  noteFromCreator?: string;
}

export interface DemoWebsite {
  id: string;
  title: string;
  category: EventType;
  description: string;
  screenshotUrl: string;
  hearts: number;
  tags: string[];
}
