interface ButtonProps{
    buttonText:string,
     variant: string,
      onClickHandler: () => void;
}
const Button = (
    {buttonText, variant, onClickHandler}: ButtonProps) => {
        const variantSwitch = (variant:string) =>{
            switch(variant){
                case "primary":
                    return "bg-green-700  text-black"
                case "secondary":
                    return "bg-white text-green-500 border-1 border-green"
                default:
                    return "bg-green text-black"
            }
        };
const variantClass = variantSwitch(variant);
    return (
        <button className={`${variantClass} px-[16px] py-[12px] border-none rounded-sm cursor-pointer`} onClick={onClickHandler
        }>
            {buttonText}
        </button>
    );
};
export default Button;