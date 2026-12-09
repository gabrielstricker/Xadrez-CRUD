import type { InputHTMLAttributes } from 'react'

interface CampoProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  erro?: string
}

// Input com label e mensagem de erro, reaproveitado em todos os formulários
export default function Campo({ label, erro, id, ...resto }: CampoProps) {
  const idCampo = id ?? resto.name
  return (
    <div className={`campo ${erro ? 'campo-erro' : ''}`}>
      <label htmlFor={idCampo}>{label}</label>
      <input id={idCampo} {...resto} />
      {erro && <span className="msg-erro">{erro}</span>}
    </div>
  )
}
