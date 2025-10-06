import { create } from "zustand";
type FormState = {
  past: any[];
  present: any;
  future: any[];
  setPresent: (data: any) => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
}

export const useCustomFormHistory = create<FormState>((set, get) =>  ({
  past: [],
  present: {},
  future: [],

  setPresent: (data) => {
    const { past, present } = get();
    set({
      past: [...past, present],
      present: data, 
      future: [],
    });
  },
undo: () => {
  const { past, present, future } = get();
  if (past.length === 0) return;
  const previous = past[past.length - 1];
  const newPast = past.slice(0, past.length - 1);
  set({
    past: newPast,
    present: previous,
    future: [present, ...future],
  });
},
redo: () => {
  const { past, present, future } = get();
  if (future.length === 0) return;
  const next = future[0];
  const newFuture = future.slice(1);
  set({
    past: [...past, present],
    present: next,
    future: newFuture,
  });
},
reset: () => {
  set({
    past: [],
    present: {},
    future: [],
  });
},
}));
