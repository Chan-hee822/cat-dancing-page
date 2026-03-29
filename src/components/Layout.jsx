import '../styles/layout.css'

export default function Layout({ children }) {
  return (
    <main className="layout">
      <header className="header">
        <h1 className="title">🐱 댄싱 캣!</h1>
        <p className="subtitle">고양이의 신나는 댄스 타임</p>
      </header>
      <section className="content">
        {children}
      </section>
      <footer className="footer">
        <p>클릭해서 멈추거나 속도를 바꿔보세요 🎵</p>
      </footer>
    </main>
  )
}
