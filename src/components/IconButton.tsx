type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { title?: string };
const IconButton: React.FC<Props> = (props) => (
  <button {...props} className={`ghost-icon ${props.className || ""}`} />
);
export default IconButton;
