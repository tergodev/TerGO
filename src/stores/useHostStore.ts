import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import type { Host } from '../types';

interface HostStore {
  hosts: Host[];
  loading: boolean;
  error: string | null;
  
  fetchHosts: () => Promise<void>;
  addHost: (host: Omit<Host, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateHost: (id: string, updates: Partial<Host>) => Promise<void>;
  deleteHost: (id: string) => Promise<void>;
  testConnection: (host: Omit<Host, 'id' | 'created_at' | 'updated_at'>) => Promise<{ success: boolean; message: string }>;
}

export const useHostStore = create<HostStore>((set, get) => ({
  hosts: [],
  loading: false,
  error: null,
  
  fetchHosts: async () => {
    set({ loading: true, error: null });
    try {
      const hosts = await invoke<Host[]>('db_get_all_hosts');
      set({ hosts, loading: false });
    } catch (error) {
      set({ error: String(error), loading: false });
    }
  },
  
  addHost: async (hostData) => {
    try {
      const timestamp = Date.now();
      const newHost: Host = {
        ...hostData,
        id: crypto.randomUUID(),
        created_at: timestamp,
        updated_at: timestamp,
      };
      
      const createdHost = await invoke<Host>('db_create_host', { host: newHost });
      set({ hosts: [...get().hosts, createdHost] });
    } catch (error) {
      set({ error: String(error) });
      throw error;
    }
  },
  
  updateHost: async (id, updates) => {
    try {
      const host = get().hosts.find(h => h.id === id);
      if (!host) throw new Error('Host not found');
      
      const updatedHost = { ...host, ...updates, updated_at: Date.now() };
      await invoke('db_update_host', { hostId: id, host: updatedHost });
      
      set({
        hosts: get().hosts.map(h => h.id === id ? updatedHost : h)
      });
    } catch (error) {
      set({ error: String(error) });
      throw error;
    }
  },
  
  deleteHost: async (id) => {
    try {
      await invoke('db_delete_host', { hostId: id });
      set({ hosts: get().hosts.filter(h => h.id !== id) });
    } catch (error) {
      set({ error: String(error) });
      throw error;
    }
  },
  
  testConnection: async (hostData) => {
    try {
      // TODO: Implement actual SSH connection test via Tauri
      // For now, return mock response
      return {
        success: true,
        message: 'Connection test not yet implemented'
      };
    } catch (error) {
      return {
        success: false,
        message: String(error)
      };
    }
  },
}));
