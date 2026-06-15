import { createContext, useContext } from "react";
export type FormContextType = {
    updateFormField: (value:string, id:string)=>void

}

export const formContext = createContext<FormContextType>({
        updateFormField: () => console.warn('Dont forget FormContextProvider!')
    })

 export function useFormContext() {
    const context = useContext(formContext)
    if (!context) {
        throw new Error('This component should be used whithin <Form>  component')
    }
    return context
}


