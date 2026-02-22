import { createContext, useState } from "react";

export const PresentationContext = createContext();

export const PresentationProvider = ({ children }) => {
  const [presentationData, setPresentationData] = useState(null);

  return (
    <PresentationContext.Provider value={{ presentationData, setPresentationData }}>
      {children}
    </PresentationContext.Provider>
  );
};