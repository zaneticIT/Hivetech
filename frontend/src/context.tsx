import { createContext, useContext } from "react";
import { Task } from "./types";

type ModalContextType = {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  onAddTask: (task: Task) => void;
  onReplaceId: (tempId: number, realId: number) => void;
  onAddFailed: (tempId: number) => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ModalContextType;
}) {
  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside ModalProvider");
  return context;
}
