const EMAIL = "itsponikar@gmail.com";

const Footer = () => (
  <footer>
    <span suppressHydrationWarning>{`© ${new Date().getFullYear()} Darshan Ponikar`}</span>
    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
  </footer>
);

export default Footer;
