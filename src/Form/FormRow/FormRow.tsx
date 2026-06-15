import './FormRow.css'

function FormRow({children}:{children:React.ReactNode}){
    return(
        <div className='row'>{children}</div>
    )
}

export default FormRow;