import { useState } from 'react'
import { Boxes, CheckCircle2, Cloud, Database, RadioTower, ScanLine, ShieldCheck, Truck, Unplug, Warehouse } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { type Locale, type ModuleKey } from '../content/site'
import { getCopy, modulePath, pathFor } from '../lib/i18n'
import { SEO } from '../components/SEO'
import { Flow } from '../components/Flow'
import { Architecture } from '../components/Architecture'
import { ModuleGrid } from '../components/ModuleGrid'

const messages = {
  pt: {
    kicker:'INTELIGÊNCIA FÍSICA PARA LOGÍSTICA', title:'Controle o que acontece', accent:'no mundo real.', body:'Conecte RFID, Edge e sistemas de gestão para conferir mercadorias, identificar divergências e transformar movimentações em eventos auditáveis.', platform:'Conheça a plataforma', demo:'Agende uma demonstração', concept:'Imagem conceitual de uma doca RFID', layers:['Captura RFID','Decisão no Edge','Integração WMS / ERP / TMS'],
    proof:'A operação física e o sistema, em sintonia.', proofBody:'O WMS registra a carga esperada. A TagSense foi projetada para validar o que efetivamente passa pela doca e indicar exceções antes da expedição.', example:'Simulação de conferência', expected:'Volumes esperados', read:'Volumes confirmados', missing:'Pendências', alert:'Divergência detectada: conferir antes da saída.', complete:'Todos os volumes confirmados neste cenário.', validate:'Simular leitura dos volumes restantes', reset:'Reiniciar cenário', assist:'Demonstração interativa · dados fictícios',
    modules:'Uma plataforma. Toda a operação.', modulesBody:'Comece pelo ponto de maior impacto e evolua com módulos conectados ao mesmo núcleo de eventos.', more:'Explorar soluções', roadmap:'Em evolução', field:'Do chão do CD à gestão', fieldBody:'Leitores, coletores e portais RFID alimentam o contexto operacional. A arquitetura une captura física, regras, processamento local e integração com os sistemas existentes.', fieldCta:'Entenda a tecnologia', pilot:'Comece pela sua operação.', pilotBody:'Desenhamos uma prova de conceito com escopo, critérios de sucesso e indicadores antes de expandir. Fale com a TagSense.',
  },
  en: {
    kicker:'PHYSICAL INTELLIGENCE FOR LOGISTICS', title:'Control what happens', accent:'in the real world.', body:'Connect RFID, Edge and business systems to verify goods, identify discrepancies and turn movements into auditable events.', platform:'Explore the platform', demo:'Book a demo', concept:'Concept image of an RFID dock', layers:['RFID capture','Edge decisions','WMS / ERP / TMS integration'],
    proof:'Physical operations and systems, in sync.', proofBody:'The WMS records the expected load. TagSense is designed to validate what actually passes through the dock and flag exceptions before shipping.', example:'Verification simulation', expected:'Expected packages', read:'Confirmed packages', missing:'Pending', alert:'Discrepancy detected: verify before departure.', complete:'All packages confirmed in this scenario.', validate:'Simulate reading remaining packages', reset:'Reset scenario', assist:'Interactive demo · fictional data',
    modules:'One platform. The entire operation.', modulesBody:'Start with the highest-impact point and expand with modules connected to the same event core.', more:'Explore solutions', roadmap:'In development', field:'From warehouse floor to management', fieldBody:'Readers, handhelds and RFID portals feed operational context. The architecture combines physical capture, rules, local processing and integration with existing systems.', fieldCta:'Explore the technology', pilot:'Start with your operation.', pilotBody:'We design a proof of concept with scope, success criteria and metrics before scaling. Talk to TagSense.',
  },
  es: {
    kicker:'INTELIGENCIA FÍSICA PARA LOGÍSTICA', title:'Controle lo que ocurre', accent:'en el mundo real.', body:'Conecte RFID, Edge y sistemas de gestión para verificar mercancías, identificar divergencias y convertir movimientos en eventos auditables.', platform:'Conozca la plataforma', demo:'Agende una demo', concept:'Imagen conceptual de un muelle RFID', layers:['Captura RFID','Decisión en Edge','Integración WMS / ERP / TMS'],
    proof:'La operación física y el sistema, en sintonía.', proofBody:'El WMS registra la carga esperada. TagSense está diseñada para validar lo que realmente pasa por el muelle e indicar excepciones antes de la expedición.', example:'Simulación de verificación', expected:'Volúmenes esperados', read:'Volúmenes confirmados', missing:'Pendientes', alert:'Divergencia detectada: comprobar antes de salir.', complete:'Todos los volúmenes confirmados en este escenario.', validate:'Simular lectura de los volúmenes restantes', reset:'Reiniciar escenario', assist:'Demo interactiva · datos ficticios',
    modules:'Una plataforma. Toda la operación.', modulesBody:'Empiece por el punto de mayor impacto y avance con módulos conectados al mismo núcleo de eventos.', more:'Explorar soluciones', roadmap:'En evolución', field:'Del piso del CD a la gestión', fieldBody:'Lectores, colectores y portales RFID alimentan el contexto operativo. La arquitectura combina captura física, reglas, procesamiento local e integración con los sistemas existentes.', fieldCta:'Conozca la tecnología', pilot:'Empiece por su operación.', pilotBody:'Diseñamos una prueba de concepto con alcance, criterios de éxito e indicadores antes de expandir. Hable con TagSense.',
  }
}

const featured: { key: ModuleKey; Icon: typeof RadioTower }[] = [
  {key:'dock', Icon:RadioTower}, {key:'inventory', Icon:Warehouse}, {key:'tunnel', Icon:ScanLine}, {key:'load', Icon:Truck}
]

export function HomePage({locale}:{locale:Locale}) {
  const c=getCopy(locale); const t=messages[locale]; const location=useLocation()
  return <>
    <SEO locale={locale} title={c.meta.title} description={c.meta.description} path={location.pathname}/>
    <section className="ts-hero" aria-labelledby="home-title">
      <img className="ts-hero-photo" src="/media/logistics-dock.webp" alt={t.concept} width="1672" height="941" fetchPriority="high"/>
      <div className="ts-hero-overlay"/>
      <div className="container ts-hero-content">
        <span className="ts-kicker"><RadioTower size={18} aria-hidden="true"/>{t.kicker}</span>
        <h1 id="home-title">{t.title}<br/><span>{t.accent}</span></h1>
        <p>{t.body}</p>
        <div className="hero-actions"><Link className="btn btn-primary" to={pathFor(locale,'contact')}>{t.demo}</Link><Link className="btn btn-secondary" to={pathFor(locale,'platform')}>{t.platform}</Link></div>
        <div className="ts-hero-trust">{[RadioTower,Cloud,Database].map((Icon,i)=><span key={t.layers[i]}><Icon size={20} aria-hidden="true"/>{t.layers[i]}</span>)}</div>
      </div>
    </section>
    <section className="ts-proof section">
      <div className="container ts-proof-grid">
        <div><span className="ts-kicker">WMS + RFID + EDGE</span><h2>{t.proof}</h2><p className="lead">{t.proofBody}</p><Link className="text-link" to={modulePath(locale,'dock')}>TagSense {c.modules.dock.name} <RadioTower size={18}/></Link></div>
        <DockSimulation locale={locale}/>
      </div>
    </section>
    <section className="section ts-module-section">
      <div className="container">
        <div className="section-head"><div><span className="ts-kicker">{locale==='pt'?'PLATAFORMA TAGSENSE':locale==='en'?'TAGSENSE PLATFORM':'PLATAFORMA TAGSENSE'}</span><h2>{t.modules}</h2></div><p>{t.modulesBody}</p></div>
        <div className="ts-featured">{featured.map(({key,Icon})=><Link key={key} to={modulePath(locale,key)} className="ts-featured-card"><span className="ts-feature-icon"><Icon size={30}/></span><strong>TagSense {c.modules[key].name}</strong><p>{c.modules[key].short}</p><span className="ts-feature-label">{t.more}</span></Link>)}</div>
        <ModuleGrid locale={locale} exclude={featured.map(x=>x.key)}/>
      </div>
    </section>
    <section className="ts-field section">
      <div className="container ts-field-grid">
        <figure><img src="/media/logistics-inventory.webp" alt={locale==='pt'?'Imagem conceitual de uma conferência com coletor RFID':locale==='en'?'Concept image of handheld RFID verification':'Imagen conceptual de verificación con colector RFID'} width="1672" height="941" loading="lazy"/><figcaption>RFID / EDGE / WMS</figcaption></figure>
        <div><span className="ts-kicker"><Unplug size={18}/> {locale==='pt'?'OPERAÇÕES CONECTADAS':locale==='en'?'CONNECTED OPERATIONS':'OPERACIONES CONECTADAS'}</span><h2>{t.field}</h2><p className="lead">{t.fieldBody}</p><Link className="btn btn-secondary" to={pathFor(locale,'technology')}>{t.fieldCta}</Link></div>
      </div>
    </section>
    <section className="section flow-stage"><div className="container"><div className="section-head"><div><span className="ts-kicker">{c.flow.eyebrow}</span><h2>{c.flow.title}</h2></div><p>{locale==='pt'?'Veja como uma mercadoria percorre o centro de distribuição e como cada etapa gera contexto para a próxima.':locale==='en'?'Follow a shipment through the distribution center and see how each step creates context for the next.':'Siga una mercancía por el centro de distribución y vea cómo cada etapa genera contexto para la siguiente.'}</p></div><Flow locale={locale}/></div></section>
    <section className="section home-architecture"><div className="container"><div className="section-head"><div><span className="ts-kicker">{c.architecture.eyebrow}</span><h2>{c.architecture.title}</h2></div><p>{c.architecture.subtitle}</p></div><div className="surface home-architecture-surface"><Architecture locale={locale}/></div></div></section>
    <section className="section compact home-final-cta"><div className="container ts-final"><div className="home-final-cta-icon"><Boxes size={32}/></div><div><span className="ts-kicker">TAGSENSE</span><h2>{t.pilot}</h2><p>{t.pilotBody}</p></div><Link className="btn btn-primary" to={pathFor(locale,'contact')}>{t.demo}</Link></div></section>
  </>
}

function DockSimulation({locale}:{locale:Locale}){
  const t=messages[locale]; const [done,setDone]=useState(false)
  const expected=48; const read=done?48:46
  return <div className="ts-console">
    <div className="ts-console-head"><div><span className="ts-console-context">TAGSENSE / {getCopy(locale).modules.dock.name.toUpperCase()}</span><h3>{t.example}</h3></div><ShieldCheck size={26} aria-hidden="true"/></div>
    <div className="ts-console-tags"><span>CD-01</span><span>DOCK-07</span><span>LOAD-98471</span></div>
    <div className="ts-console-metrics">{[[t.expected,expected],[t.read,read],[t.missing,expected-read]].map(([label,n])=><div key={label}><span>{label}</span><strong>{n}</strong></div>)}</div>
    <div className="ts-console-progress" role="progressbar" aria-label={t.read} aria-valuemin={0} aria-valuemax={expected} aria-valuenow={read}><div style={{width:`${read/expected*100}%`}}/></div>
    <div className={'ts-console-status '+(done?'is-done':'')} role="status">{done?<CheckCircle2 size={20}/>:<RadioTower size={20}/>}<span>{done?t.complete:t.alert}</span></div>
    <button className="btn btn-secondary ts-simulate" onClick={()=>setDone(v=>!v)}>{done?t.reset:t.validate}</button>
    <small>{t.assist}</small>
  </div>
}
