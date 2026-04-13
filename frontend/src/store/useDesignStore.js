import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      email: null,
      setAuth: (token, email) => set({ token, email }),
      logout: () => set({ token: null, email: null }),
      isAuthenticated: () => !!get().token
    }),
    { name: 'auth-storage' }
  )
);

export const useDesignStore = create((set, get) => ({
  designConfig: {
    width: 20.0,
    length: 15.0,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    style: "Modern",
  },
  blueprint: null,
  selectedRoomId: null,
  isGenerating: false,
  currentProjectId: null,
  projectName: "My New Project",

  setDesignConfig: (newConfig) => set((state) => ({ 
    designConfig: { ...state.designConfig, ...newConfig } 
  })),
  setProjectName: (name) => set({ projectName: name }),
  setSelectedRoom: (roomId) => set({ selectedRoomId: roomId }),

  generateLayout: async () => {
    set({ isGenerating: true });
    try {
      const state = get();
      const res = await fetch("http://127.0.0.1:8000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state.designConfig)
      });
      const data = await res.json();
      if (data.success) {
        set({ blueprint: data.blueprint });
      }
    } catch (err) {
      console.error("Failed to generate layout", err);
    } finally {
      set({ isGenerating: false });
    }
  },

  updateRoomColor: (roomId, color) => set((state) => {
    if (!state.blueprint) return state;
    
    const updatedRooms = state.blueprint.rooms.map(room => 
      room.id === roomId ? { ...room, color } : room
    );

    return {
      blueprint: {
        ...state.blueprint,
        rooms: updatedRooms
      }
    };
  }),

  // Project Saving to Authenticated Backend
  saveProject: async () => {
    const { token } = useAuthStore.getState();
    const state = get();
    if (!token) return;

    try {
      const url = state.currentProjectId 
        ? `http://127.0.0.1:8000/api/projects/${state.currentProjectId}`
        : "http://127.0.0.1:8000/api/projects";
        
      const method = state.currentProjectId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: state.projectName,
          config: state.designConfig,
          blueprint: state.blueprint
        })
      });
      
      const data = await res.json();
      if (data.success && data.project_id) {
        set({ currentProjectId: data.project_id });
      }
      return data.success;
    } catch (err) {
      console.error("Save failed", err);
      return false;
    }
  },
  
  loadProject: async (projectId) => {
    const { token } = useAuthStore.getState();
    if (!token) return;
    
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/projects/${projectId}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.project) {
        set({
          currentProjectId: data.project.id,
          projectName: data.project.name,
          designConfig: data.project.config,
          blueprint: data.project.blueprint
        });
      }
    } catch (err) {
      console.error("Load failed", err);
    }
  },

  resetState: () => set({
    currentProjectId: null,
    projectName: "My New Project",
    blueprint: null,
    selectedRoomId: null
  })
}));
