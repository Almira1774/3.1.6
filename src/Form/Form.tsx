import './Form.css'
import { formContext } from "../context";
import FormButton from "./FormButton/FormButton";
import FormInput from "./FormInput/FormInput";
import FormRow from "./FormRow/FormRow";



function Form({ setFormData, children }: {
    setFormData: React.Dispatch<React.SetStateAction<Record<string, string>>>
    children: React.ReactNode
}) {

    const updateFormField = (value: string, id: string) => {


        setFormData(prev => ({ ...prev, [id]: value }))

    }

    return (
        < formContext.Provider
            value={{ updateFormField }}
        >
            <form className='form'>{children}</form>
        </formContext.Provider >
    )
}


Form.Row = FormRow
Form.Input = FormInput
Form.Button = FormButton
export default Form;