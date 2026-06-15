import './formButton.css'

function FormButton({onClick,children}:{onClick:()=>void,children:string}){
    return(
        <button className='button'
         onClick={onClick}>{children}</button>
    )
}

export default FormButton