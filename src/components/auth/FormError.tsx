/** Inline form error; renders nothing while there is no message. */
export default function FormError({ message }: { message: string }): React.JSX.Element | null {
  if (!message) return null
  return <p role="alert" className="text-sm text-rose-300 font-body">{message}</p>
}
