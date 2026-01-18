export interface Host {
  id: string;
  name: string;
  host: string;
  port: number;
  username: string;
  auth_method: 'key' | 'password' | 'agent';
  key_path?: string;
  group_id?: string;
  tags: string[];
  icon?: string;
  color?: string;
  created_at: number;
  updated_at: number;
  last_synced_at?: number;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  parent_id?: string;
  created_at: number;
  updated_at: number;
}

export interface Profile {
  id: string;
  name: string;
  terminal_theme: string;
  font_size: number;
  cursor_style: string;
  created_at: number;
}

export interface Session {
  id: string;
  host_id: string;
  started_at: number;
  is_connected: boolean;
}

export interface Snippet {
  id: string;
  name: string;
  description?: string;
  content: string;
  language?: string;
  tags: string[];
  created_at: number;
  updated_at: number;
}
