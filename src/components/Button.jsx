
const varients = {
    primary : "bg-green-600 hover:bg-green-700",
    secondary : "bg-gray-600 hover:bg-gray-700",
    danger : "bg-red-600 hover:bg-red-700"
}
function Button({
    text,
    onClick,
    disabled,
    varient="primary"
}){
    return(
        <>
            <button
            
            onClick={onClick}
            disabled={disabled}
            className={`px-4 py-2 rounded-md text-white font-sans font-[500] ${disabled ? `bg-gray-500 cursor-not-allowed`: `${varients[varient]}`} `}
            >{text}</button>
        </>
    )
}

export default Button;