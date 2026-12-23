import Contours from '../components/Contours.jsx'
import { useStore } from '../store/useStore.js'
import { useUI } from '../store/useUI.js'
import { t } from '../lib/i18n.js'
import { DEMO_SEEDED } from '../lib/demo.js'
import BrandLogo from '../components/BrandLogo.jsx'
import LanguageChip from '../components/LanguageChip.jsx'
import { Button } from '../components/ui.jsx'
import { useState } from 'react'
import { passwordOn, PasswordRegisterForm, PasswordSignInSheet } from '../components/PasswordAuth.jsx'

function RegisterSheet({ close }) {
  const inviteOnly = useStore(s => !!s.config?.invite_only)
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  return <>
    <h3>{t('Create your profile')}</h3>
    <div className="muted small" style={{ marginBottom: 14 }}>{t('Pick a name and a password. You sign in with both.')}</div>
    <PasswordRegisterForm close={close} inviteOnly={inviteOnly} name={name} setName={setName} code={code} setCode={setCode} />
  </>
}

export default function Login() {
  const config = useStore(s => s.config)
  const seeded = !!localStorage.getItem(DEMO_SEEDED)
  const register = () => useUI.getState().openSheet(close => <RegisterSheet close={close} />)
  return (
    <div className="narrow account-entry vorza-login">
      <Contours />
      <LanguageChip />
      <h1><BrandLogo size={40} /></h1>
      {seeded ? <div className="card" role="status">
        Este endereço contém os dados de demonstração. Abra o endereço do servidor Vorza na porta 8080 para acessar sua conta.
      </div> : !passwordOn(config) ? <>
        <p role="alert">{config ? 'Ative o login por senha no servidor Vorza.' : 'Não foi possível conectar ao servidor Vorza. Confira se ele está ligado.'}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>Tentar novamente</Button>
      </> : <>
        <div className="card vorza-credentials">
          <PasswordSignInSheet close={() => {}} />
        </div>
        <Button variant="ghost" onClick={register}>{t('Create new profile')}</Button>
      </>}
    </div>
  )
}
