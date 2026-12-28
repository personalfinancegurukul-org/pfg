import logo from './logo.svg'

/** The approved logo and name. Each app puts its own link around it. */
export function LogoMark() {
  return (
    <span className="logo">
      <img src={logo} alt="" width={40} height={40} />
      <span className="p">Personal</span><span className="f">Finance</span><span className="g">Gurukul</span>
    </span>
  )
}
