import { createContext, useContext, ReactNode, useState } from 'react';
import { CompanyData } from 'types/interfaces';

export type BookingData = {
  seats?: number;
  phone?: string;
  discount?: number;
  paymentMethod?: string;
};

interface AppContextType {
  companyData: CompanyData;
  setCompanyData: (data: CompanyData) => void;
  bookingData: BookingData;
  setBookingData: (data: BookingData) => void;
}



const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children, companyData }: { children: ReactNode, companyData: CompanyData }) {
  const [companyDataInfo, setCompanyDataInfo] = useState<CompanyData>(companyData);
  const [bookingData, setBookingData] = useState<BookingData>({});

  const value = {
    companyData: companyDataInfo,
    setCompanyData: setCompanyDataInfo,
    bookingData,
    setBookingData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}