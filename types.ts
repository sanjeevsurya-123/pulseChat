
export interface Message {
  id: string;
  username: string;
  text: string;
  timestamp: number;
  type: 'chat' | 'system';
  isMe?: boolean;
}

export interface User {
  username: string;
}

export enum MessageType {
  CHAT = 'chat',
  SYSTEM = 'system'
}
