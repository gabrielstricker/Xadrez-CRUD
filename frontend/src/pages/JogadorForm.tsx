import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { api, ApiError } from '../api/api'
import { jogadorSchema, TITULOS } from '../schemas/jogador.schema'
import { errosPorCampo } from '../schemas/auth.schema'
import type { Jogador, PerfilChessCom } from '../types'
import Campo from '../components/Campo'

const VAZIO = { nome: '', pais: '', titulo: '', rating: '', imagem: '', chessComUsername: '' }

// O mesmo formulário serve para CREATE (/jogadores/novo) e UPDATE (/jogadores/:id/editar)
export default function JogadorForm() {
  const { id } = useParams()
  const editando = Boolean(id)
  const navigate = useNavigate()
  const location = useLocation()
  // vindo da página do Chess.com, já chega com o usuário preenchido
  const chessComInicial = (location.state as { chessCom?: string } | null)?.chessCom ?? ''

  const [form, setForm] = useState({ ...VAZIO, chessComUsername: chessComInicial })
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [importando, setImportando] = useState(false)
  const [salvando, setSalvando] = useState(false)

  // Ao editar, carrega os dados atuais
  useEffect(() => {
    if (!id) return
    api<Jogador>(`/jogadores/${id}`)
      .then((j) => setForm({
        nome: j.nome, pais: j.pais, titulo: j.titulo, rating: String(j.rating),
        imagem: j.imagem, chessComUsername: j.chessComUsername ?? '',
      }))
      .catch((e) => setErroGeral(e.message))
  }, [id])

  function alterar(campo: keyof typeof VAZIO, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  // Preenche o formulário com dados da API do Chess.com
  async function importar() {
    if (!form.chessComUsername.trim()) {
      setErros({ ...erros, chessComUsername: 'Digite o usuário do Chess.com para importar' })
      return
    }
    try {
      setImportando(true)
      setErroGeral('')
      const p = await api<PerfilChessCom>(`/chesscom/${form.chessComUsername.trim()}`)
      const melhorRating = Math.max(p.ratings.rapid ?? 0, p.ratings.blitz ?? 0, p.ratings.bullet ?? 0)
      setForm({
        ...form,
        nome: p.nome,
        pais: p.pais ?? form.pais,
        titulo: p.titulo && (TITULOS as readonly string[]).includes(p.titulo) ? p.titulo : 'Sem título',
        rating: String(p.ratings.fide || melhorRating || form.rating),
        imagem: p.avatar ?? form.imagem,
        chessComUsername: p.username,
      })
      setErros({})
    } catch (err) {
      setErroGeral((err as Error).message)
    } finally {
      setImportando(false)
    }
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const resultado = jogadorSchema.safeParse(form)
    if (!resultado.success) {
      setErros(errosPorCampo(resultado.error))
      return
    }
    setErros({})

    try {
      setSalvando(true)
      await api(editando ? `/jogadores/${id}` : '/jogadores', {
        method: editando ? 'PUT' : 'POST',
        body: JSON.stringify(resultado.data),
      })
      navigate('/')
    } catch (err) {
      // erros de validação devolvidos pelo backend
      if (err instanceof ApiError && err.detalhes) {
        setErros(Object.fromEntries(err.detalhes.map((d) => [d.campo, d.mensagem])))
      }
      setErroGeral((err as Error).message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="form-pagina">
      <Link to="/" className="voltar">← Voltar</Link>
      <h1>{editando ? 'Editar jogador' : 'Novo jogador'}</h1>

      <form className="painel" onSubmit={enviar} noValidate>
        {erroGeral && <div className="alerta alerta-erro">{erroGeral}</div>}

        <div className="importar">
          <Campo label="Usuário no Chess.com (opcional)" name="chessComUsername" value={form.chessComUsername}
            erro={erros.chessComUsername} placeholder="ex.: magnuscarlsen"
            onChange={(e) => alterar('chessComUsername', e.target.value)} />
          <button type="button" className="btn btn-secundario" onClick={importar} disabled={importando}>
            {importando ? 'Importando...' : 'Importar dados'}
          </button>
        </div>

        <div className="form-grade">
          <Campo label="Nome" name="nome" value={form.nome} erro={erros.nome}
            onChange={(e) => alterar('nome', e.target.value)} />
          <Campo label="País" name="pais" value={form.pais} erro={erros.pais}
            onChange={(e) => alterar('pais', e.target.value)} />

          <div className={`campo ${erros.titulo ? 'campo-erro' : ''}`}>
            <label htmlFor="titulo">Título</label>
            <select id="titulo" value={form.titulo} onChange={(e) => alterar('titulo', e.target.value)}>
              <option value="">Selecione...</option>
              {TITULOS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {erros.titulo && <span className="msg-erro">{erros.titulo}</span>}
          </div>

          <Campo label="Rating" name="rating" type="number" value={form.rating} erro={erros.rating}
            onChange={(e) => alterar('rating', e.target.value)} />
        </div>

        <Campo label="URL da imagem" name="imagem" value={form.imagem} erro={erros.imagem}
          onChange={(e) => alterar('imagem', e.target.value)} />
        {form.imagem && <img className="previa" src={form.imagem} alt="Prévia" />}

        <div className="form-acoes">
          <Link to="/" className="btn btn-fantasma">Cancelar</Link>
          <button className="btn btn-primario" disabled={salvando}>
            {salvando ? 'Salvando...' : editando ? 'Salvar alterações' : 'Cadastrar'}
          </button>
        </div>
      </form>
    </section>
  )
}
