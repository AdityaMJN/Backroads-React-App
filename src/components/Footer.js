import { pageLinks } from '../data'
import { SocialLinks } from '../Socialdata.js'
const Footer = () => {
  return (
    <footer className="section footer">
      <ul className="footer-links">
        {pageLinks.map((link) => {
          return (
            <li key={link.id}>
              <a href={link.href} className="footer-link" rel="noreferrer">
                {link.text}
              </a>
            </li>
          )
        })}
      </ul>
      <ul className="footer-icons">
        {SocialLinks.map((socLink) => {
          return (
            <li key={socLink.id}>
              <a
                href={socLink.href}
                target="_blank"
                className="footer-icon"
                rel="noreferrer"
              >
                <i className={socLink.icon}></i>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="copyright">
        copyright &copy; Backroads travel tours company
        <span id="date">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  )
}
export default Footer
