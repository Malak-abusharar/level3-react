import { createContext, useReducer } from "react";
const Data= createContext();


const initialData = { theme: localStorage.getItem("Theme")  === null? "light" :
   localStorage.getItem("Theme")};
const reducer = (firstState, action) => {
  switch (action.type){
    case "CHANGE_THEME":
      return { ...firstState, theme: action.newValue};
      default:
        return firstState;
  }
};


export function DataProvider({ children }) {
const [firstState, dispatch] = useReducer(reducer, initialData);


const changeTheme = (newTheme) => {
localStorage.setItem("Theme",newTheme)
dispatch({ type: "CHANGE_THEME", newValue: newTheme });
};

return (
<Data.Provider value={{ ...firstState, changeTheme}}>
{children}
</Data.Provider>
);
}
export default Data;