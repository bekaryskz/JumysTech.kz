import { createContext, useContext, useState } from 'react';

const VacancyContext = createContext();

export function VacancyProvider({ children }) {
  const [vacancies, setVacancies] = useState([]);

  const addVacancy = (vacancy) => {
    setVacancies((prev) => [...prev, vacancy]);
  };

  return (
    <VacancyContext.Provider value={{ vacancies, addVacancy }}>
      {children}
    </VacancyContext.Provider>
  );
}

export function useVacancies() {
  return useContext(VacancyContext);
}
export default VacancyContext;
