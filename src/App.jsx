import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="nav-container">
          <h2 className="logo">Marcos Developer</h2>

          <nav>
            <a href="#sobre">Sobre</a>
            <a href="#tecnologias">Tecnologias</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main className="page-container">
        <section className="hero" id="inicio">
          <div className="hero-content">
            <div className="profile-photo">
              <img src="/foto.jpg" alt="Marcos Antônio" />
            </div>

            <h1>
              Olá, eu sou <span>Marcos Antônio</span>
            </h1>

            <p>
              Desenvolvedor Front-End em formação, criando interfaces modernas,
              responsivas e funcionais com HTML, CSS, JavaScript e React.
            </p>

            <div className="buttons">
              <a href="#projetos" className="btn-primary">Ver projetos</a>
              <a
                href="https://github.com/marcosjr2003"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                GitHub
              </a>
              <a
                href="/curriculo.pdf"
                className="btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                Baixar currículo
              </a>
            </div>
          </div>
        </section>

        <section className="skills-strip">
          <div className="skill-pill">HTML</div>
          <div className="skill-pill">CSS</div>
          <div className="skill-pill">JavaScript</div>
          <div className="skill-pill">React</div>
          <div className="skill-pill">Git</div>
          <div className="skill-pill">GitHub</div>
          <div className="skill-pill">Responsividade</div>
          <div className="skill-pill">UI</div>
        </section>

        <section id="sobre" className="section">
          <div className="section-box">
            <h2>Sobre mim</h2>
            <p>
              Estou em transição para a área de tecnologia e desenvolvendo
              projetos práticos para evoluir em desenvolvimento front-end.
              Meu foco é criar interfaces modernas, responsivas e bem
              estruturadas, transformando ideias em experiências visuais
              agradáveis e funcionais.
            </p>
          </div>
        </section>

        <section id="tecnologias" className="section">
          <div className="section-header">
            <h2>Tecnologias</h2>
            <p>Ferramentas e conhecimentos que venho desenvolvendo.</p>
          </div>

          <div className="tech-grid">
            <div className="tech-card">
              <h3>HTML5</h3>
              <p>Estrutura semântica e organização de páginas.</p>
            </div>
            <div className="tech-card">
              <h3>CSS3</h3>
              <p>Layouts responsivos, animações e estilização moderna.</p>
            </div>
            <div className="tech-card">
              <h3>JavaScript</h3>
              <p>Interatividade, manipulação do DOM e lógica de interface.</p>
            </div>
            <div className="tech-card">
              <h3>React</h3>
              <p>Construção de interfaces componentizadas e dinâmicas.</p>
            </div>
            <div className="tech-card">
              <h3>Git & GitHub</h3>
              <p>Versionamento de código e publicação de projetos.</p>
            </div>
            <div className="tech-card">
              <h3>Responsividade</h3>
              <p>Experiências adaptadas para desktop e mobile.</p>
            </div>
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="section-header">
            <h2>Projetos</h2>
            <p>Alguns projetos que desenvolvi para praticar front-end.</p>
          </div>

          <div className="projects">
            <div className="card project-card">
              <div className="project-image gradient-1"></div>
              <div className="project-content">
                <h3>Prime Burger</h3>
                <p>
                  Landing page de hamburgueria com layout moderno, cardápio visual
                  e design responsivo.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/marcosjr2003/prime-burger-landing-page"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver no GitHub
                  </a>
                  <a
                    href="https://marcosjr2003.github.io/prime-burger-landing-page"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver projeto
                  </a>
                </div>
              </div>
            </div>

            <div className="card project-card">
              <div className="project-image gradient-2"></div>
              <div className="project-content">
                <h3>Login Page</h3>
                <p>
                  Página de login responsiva com ícones nos inputs e funcionalidade
                  de mostrar/ocultar senha.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/marcosjr2003/login-page"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver no GitHub
                  </a>
                  <a
                    href="https://marcosjr2003.github.io/login-page"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver projeto
                  </a>
                </div>
              </div>
            </div>

            <div className="card project-card">
              <div className="project-image gradient-3"></div>
              <div className="project-content">
                <h3>To Do List</h3>
                <p>
                  Aplicação de lista de tarefas com filtros, contador e
                  armazenamento no localStorage.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/marcosjr2003/todo-list"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver no GitHub
                  </a>
                  <a
                    href="https://marcosjr2003.github.io/todo-list"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver projeto
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="section">
          <div className="contact-box">
            <h2>Contato</h2>
            <p>Vamos nos conectar e compartilhar oportunidades.</p>

            <div className="links">
              <a
                href="https://github.com/marcosjr2003"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/marcos-antônio-ferreira-530412241"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a href="mailto:marcosafb.jr2@gmail.com">E-mail</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Marcos Antônio</p>
      </footer>
    </div>
  );
}

export default App;
