import "./ErrorText.css"

interface ErrorTextProps {
    message: string;
}

function ErrorText({message}: ErrorTextProps) {
    return (
        <small className="learn__error-text">{message}</small>

    )
}

export default ErrorText;