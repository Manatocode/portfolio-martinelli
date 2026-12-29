import { Projetos } from './Projetos'
import { createRoot } from 'react-dom/client'
import './style.css'

const emailProfissional: string = ''

const estudos = [
  ['Desenvolvimento', 'Java, Spring Boot, JavaScript e React'],
  ['Dados', 'SQL e PostgreSQL'],
  ['Ferramentas', 'Git e Docker'],
  ['Fundamentos', 'Redes, segurança e automação'],
] as const

function Litoral() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 420" className="litoral" fill="none" stroke="currentColor">
      <defs>
        <clipPath id="janela">
          <path d="M25 386V251a235 235 0 0 1 470 0v135Z" />
        </clipPath>
        <pattern id="hachura" width="4" height="5" patternUnits="userSpaceOnUse">
          <path d="M-1 5 5 0" strokeWidth="1.5" />
        </pattern>
        <pattern id="ceu" width="4" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1H4" strokeOpacity=".22" />
        </pattern>
      </defs>
      <g clipPath="url(#janela)">
        <path fill="url(#ceu)" stroke="none" d="M0 0H520V270H0Z" />
        <circle cx="188" cy="175" r="62" fill="currentColor" stroke="var(--papel)" strokeWidth="6" />
        <path d="M0 207Q38 201 92 216T166 226Q191 222 220 214T272 218L320 235 520 172V270H0Z"
          fill="var(--papel)" />
        <path d="M0 207Q38 201 92 216T166 226Q191 222 220 214T272 218L320 235 520 172V270H0Z"
          fill="url(#hachura)" />
        <path fill="currentColor" d="M0 201Q55 208 88 233L123 241 157 254 201 260 222 270H0Z" />
        <path fill="var(--papel)" d="M0 270H520V410H0Z" />
        {Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M0 ${273 + i * 4}h520`} strokeWidth={1 + i / 26}
            strokeDasharray={`${13 + i % 7 * 3} 3 8 5 52 9`} strokeDashoffset={i * i} />
        ))}
        <g stroke="var(--papel)" strokeWidth="3">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${168 - i % 4 * 6} ${273 + i * 4}h${40 + i % 7 * 6}`} />
          ))}
        </g>
        <g strokeWidth="2.5" strokeLinecap="round">
          <path d="M250 86q13 0 19 8 4-12 18-16M283 115q8 0 13 5 3-9 13-11M218 73q7 0 11 4 3-6 10-8" />
        </g>
        <path fill="currentColor" d="M235 320 259 299 284 293 298 270 322 263 335 237 378 228 400 213 442 219 474 202 520 195V410H282L306 392 361 376 383 350 320 338 310 326Z" />
        <g stroke="var(--papel)" fill="url(#hachura)" strokeWidth="1.5">
          <path d="M270 312 308 281 348 271 381 248 421 235 406 248 374 259 372 270 316 287Z" />
          <path d="M337 311 374 291 430 273 504 226 472 266 411 285Z" />
          <path d="M383 342 419 316 469 297 453 317 431 318Z" />
          <path d="M357 391 418 351 472 333 450 349Z" />
        </g>
        <g strokeWidth="2.6" fill="var(--papel)">
          <path d="M341 239 352 135H382L392 233Z" />
          <path fill="url(#hachura)" d="M372 135H382L392 233 372 236Z" />
          <path fill="currentColor" d="M347 171H385L387 187H346ZM344 136H390L383 144H351ZM347 106 367 92 387 106Z" />
          <path d="M354 107H380V127H354ZM367 107V127M343 135V124H391V135M367 92V81" />
          <path strokeWidth="5" d="M360 151V161M358 198V207M357 220V237" />
        </g>
      </g>
      <path d="M25 386V251a235 235 0 0 1 470 0v135Z" strokeWidth="2" />
    </svg>
  )
}

function Apresentacao() {
  return (
    <div className="abertura">
      <div>
        <p className="rotulo">Tecnologia &amp; Negócios</p>
        <h1>Gabriel Martinelli</h1>
        <p className="resumo">
          Gosto de entender como as coisas funcionam e descobrir como elas podem funcionar melhor. Estudo Análise e Desenvolvimento de Sistemas e busco, por meio dos meus projetos, unir conhecimento técnico à experiência que construí no mundo dos negócios.
        </p>
        <div className="acoes">
          <a className="botao" href="#projetos">Ver projetos <span aria-hidden="true">↓</span></a>
          <a href="#trajetoria">Minha trajetória</a>
        </div>
      </div>
      <Litoral />
    </div>
  )
}

function Portfolio() {
  return (
    <>
      <a href="#conteudo" className="atalho">Pular para o conteúdo</a>
      <header id="inicio">
        <a className="marca" href="#inicio" aria-label="G Martinelli, início">
          <svg viewBox="0 0 346 150" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round">
            <path d="M67 54 C101 42 141 9 122 6 C99 2 42 42 26 76 C9 112 58 92 92 55 C76 83 45 138 16 143 C-3 146 6 122 34 106 C65 87 111 78 148 46"/>
            <path d="M63 73 Q86 63 110 56"/>
            <path d="M97 82 C109 74 129 46 136 36 Q140 30 137 40 L119 81 C130 66 148 41 157 34 Q161 31 158 40 L142 78 C153 62 172 34 180 31 C185 29 171 53 166 66 C160 82 170 76 181 63"/>
            <path d="M196 57 C192 49 177 65 180 72 C183 78 193 63 198 54 C187 77 196 74 207 58 Q214 46 208 53 L202 69 Q211 51 218 51 C214 61 221 59 229 51 L240 29 C230 46 217 77 232 65 L246 49 C238 64 236 72 252 55 L259 47 L251 64 C261 49 274 38 268 51 C260 68 269 63 280 51 C297 35 277 43 276 55 C275 66 290 56 303 36 C318 11 302 21 294 45 C286 67 302 52 314 33 C330 7 314 19 307 42 C299 64 317 48 325 38 C313 60 326 51 342 37"/>
            <path d="M220 48 Q239 43 257 42 M250 40 l1 -2 M329 29 l1 -2"/>
          </svg>
        </a>
        <nav aria-label="Principal">
          <a href="#trajetoria">Trajetória</a>
          <a href="#competencias">Competências</a>
          <a href="#projetos">Projetos</a>
          {emailProfissional && <a href={`mailto:${emailProfissional}`}>Contato</a>}
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Apresentacao />
        <section id="trajetoria">
          <h2><span>01</span>Trajetória</h2>
          <div>
            <p>Minha trajetória profissional começou longe das linhas de código. Ao longo dos anos, tive a oportunidade de trabalhar com gestão de equipes, operações, controle financeiro e análise de indicadores. Essas experiências me ensinaram a lidar com pessoas, assumir responsabilidades e compreender os desafios que fazem parte do dia a dia de uma empresa.</p>
            <p>Ao atuar na área de negócios de uma empresa de tecnologia, passei a conhecer mais de perto a relação entre os sistemas e as necessidades reais das organizações. Acompanhei processos comerciais, propostas e projetos, conhecendo diferentes realidades empresariais e percebendo o quanto a tecnologia pode transformar a maneira como trabalhamos.</p>
            <p>Quero levar comigo tudo aquilo que aprendi antes de ingressar na tecnologia. Acredito que compreender as necessidades de um negócio e as dificuldades de quem utiliza um sistema é tão importante quanto saber desenvolvê-lo. É essa combinação de experiências que desejo transformar no meu diferencial profissional.</p>
          </div>
        </section>
        <section id="competencias">
          <h2><span>02</span>Competências</h2>
          <div>
            <p className="rotulo">Em estudo</p>
            <dl>{estudos.map(([area, temas]) => (
              <div key={area}><dt>{area}</dt><dd>{temas}</dd></div>
            ))}</dl>
          </div>
        </section>
        <section id="projetos">
          <h2><span>03</span>Projetos</h2>
          <Projetos />
        </section>
      </main>
      <footer>
        <span>Gabriel de Ramos Martinelli</span>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </>
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('Elemento raiz ausente')
createRoot(root).render(<Portfolio />)

