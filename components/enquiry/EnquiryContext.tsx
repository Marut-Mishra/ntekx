"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";

type EnquiryContextValue = {
  isOpen: boolean;
  openForm: () => void;
  closeForm: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | undefined>(
  undefined
);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openForm = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      openForm,
      closeForm,
    }),
    [isOpen, openForm, closeForm]
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error(
      "useEnquiry must be used within an EnquiryProvider"
    );
  }

  return context;
}
