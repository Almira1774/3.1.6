import './FormInput.css'
import { useFormContext } from "../../context"


function FormInput({id,placeholder}:{id:string,placeholder:string}){
    const{ updateFormField} = useFormContext()
    return(
        <input 
        className='input'
        placeholder={placeholder}
        onChange={(event)=>{updateFormField(event.currentTarget.value,id)}}></input>
        
    )
}

export default  FormInput