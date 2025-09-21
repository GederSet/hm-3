type BasketErrorProps = {
  text: string
}

const BasketError: React.FC<BasketErrorProps> = ({ text }) => {
  return <div>{text}</div>
}

export default BasketError
