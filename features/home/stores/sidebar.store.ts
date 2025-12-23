import { create } from "zustand";

type SidebarState = {
	opened: boolean;
	toggle: () => void;
	open: () => void;
	close: () => void;
};

export const useSidebarStore = create<SidebarState>((set) => ({
	opened: true,

	toggle: () => set((state) => ({ opened: !state.opened })),

	open: () => set({ opened: true }),

	close: () => set({ opened: false }),
}));
