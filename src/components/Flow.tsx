import { useEffect, useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Box, Boxes, Check, ClipboardCheck, Container, PackageCheck, PackageOpen, Pause, Play, RadioTower, RotateCcw, ScanLine, Tags, Truck, Warehouse } from 'lucide-react'
import { type Locale } from '../content/site'
import { getCopy } from '../lib/i18n'

const icons=[PackageOpen,Tags,Warehouse,ScanLine,Boxes,RadioTower,Container,RadioTower,Truck,PackageCheck]
const locations=[{x:105,y:82},{x:302,y:82},{x:499,y:82},{x:696,y:82},{x:893,y:82},{x:893,y:246},{x:696,y:246},{x:499,y:246},{x:302,y:246},{x:105,y:246}]
const route=locations.map((p,i)=>(i?'L':'M')+p.x+' '+(p.y+49)).join(' ')
const descriptions={
  pt:[
    'Os volumes chegam ao centro de distribuição. A operação relaciona a mercadoria ao pedido ou documento de entrada.',
    'Cada etiqueta recebe uma identificação RFID (EPC). O vínculo com SKU, lote e pedido permite rastrear a mercadoria nas próximas etapas.',
    'A mercadoria identificada é encaminhada à posição de estoque ou pulmão. O evento cria contexto para conferências posteriores.',
    'Leituras por coletores ou leitores fixos permitem comparar os volumes físicos com o saldo do WMS e identificar divergências.',
    'O pedido orienta a separação dos produtos. A identidade dos volumes acompanha a preparação e ajuda a identificar exceções.',
    'O túnel RFID lê os itens etiquetados em conjunto. As regras comparam SKU e quantidade com o pedido e sinalizam faltas ou excedentes.',
    'Os volumes conferidos são agrupados para a carga. A operação relaciona os itens, o pedido e o destino previsto.',
    'O portal RFID registra a passagem pela doca. A solução confronta os EPCs lidos com a carga e o veículo esperados, indicando divergências.',
    'Antes da saída, a conferência consolida os volumes carregados, faltantes e incorretos. A operação decide a liberação da carga.',
    'A saída auditada fecha o histórico físico. Eventos e confirmações podem retornar ao WMS, ERP ou TMS para rastreabilidade.'
  ],
  en:[
    'Packages arrive at the distribution center. The operation associates incoming goods with the order or inbound document.',
    'Each tag receives an RFID identity (EPC). Linking it with the SKU, lot and order supports traceability throughout the process.',
    'Identified goods are moved into stock or reserve. The event creates context for later verification.',
    'Handheld or fixed RFID readers can compare physical stock with WMS records and identify discrepancies.',
    'The order guides item picking. Package identity follows the preparation process and helps flag exceptions.',
    'An RFID tunnel reads tagged items together. Rules compare SKU and quantity against the order and flag missing or excess items.',
    'Verified packages are consolidated for a load. The operation associates items, orders and intended destinations.',
    'The RFID portal records passage through the dock. Read EPCs are compared with the expected load and vehicle to flag discrepancies.',
    'Before departure, verification consolidates loaded, missing and incorrect packages. The operator decides whether to release the load.',
    'Audited departure closes the physical history. Events and confirmations can be returned to WMS, ERP or TMS for traceability.'
  ],
  es:[
    'Los volúmenes llegan al centro de distribución. La operación relaciona las mercancías con el pedido o documento de entrada.',
    'Cada etiqueta recibe una identidad RFID (EPC). El vínculo con SKU, lote y pedido facilita la trazabilidad.',
    'La mercancía identificada se traslada al stock o reserva. El evento crea contexto para verificaciones posteriores.',
    'Lectores móviles o fijos permiten comparar el stock físico con el WMS e identificar divergencias.',
    'El pedido orienta la selección de productos. La identidad de los volúmenes acompaña la preparación y ayuda a identificar excepciones.',
    'El túnel RFID lee los artículos etiquetados en conjunto. Las reglas comparan SKU y cantidad con el pedido.',
    'Los volúmenes verificados se agrupan en la carga. La operación relaciona artículos, pedidos y destinos previstos.',
    'El portal RFID registra el paso por el muelle y compara los EPC con la carga y el vehículo esperados.',
    'Antes de la salida, la verificación consolida volúmenes cargados, faltantes e incorrectos. La operación decide la liberación.',
    'La salida auditada cierra el historial físico. Los eventos pueden volver al WMS, ERP o TMS.'
  ]
}
const copy={
 pt:{map:'JORNADA DA MERCADORIA',intro:'Veja o caminho da carga',active:'ETAPA ATUAL',play:'Reproduzir',pause:'Pausar',back:'Etapa anterior',next:'Próxima etapa',restart:'Reiniciar',step:'Etapa',of:'de',legend:'Mercadoria rastreada',done:'Etapa percorrida',explain:'Escolha uma etapa ou acompanhe a animação.',finished:'Expedição auditada',event:'EXEMPLO DE EVENTO',source:'Fluxo demonstrativo · sem dados de cliente',events:['Entrada associada','Identidade EPC criada','Posição registrada','Estoque confrontado','Pedido em preparação','SKU e quantidade conferidos','Carga consolidada','Passagem registrada','Conferência final','Histórico de saída']},
 en:{map:'GOODS JOURNEY',intro:'Follow the shipment',active:'CURRENT STEP',play:'Play',pause:'Pause',back:'Previous step',next:'Next step',restart:'Restart',step:'Step',of:'of',legend:'Tracked goods',done:'Completed step',explain:'Choose a step or follow the animation.',finished:'Audited departure',event:'EXAMPLE EVENT',source:'Demonstration flow · no customer data',events:['Inbound associated','EPC identity created','Location recorded','Stock reconciled','Order in preparation','SKU and quantity checked','Load consolidated','Passage recorded','Final verification','Departure history']},
 es:{map:'RECORRIDO DE LA MERCANCÍA',intro:'Siga el recorrido de la carga',active:'ETAPA ACTUAL',play:'Reproducir',pause:'Pausar',back:'Etapa anterior',next:'Próxima etapa',restart:'Reiniciar',step:'Etapa',of:'de',legend:'Mercancía rastreada',done:'Etapa recorrida',explain:'Elija una etapa o siga la animación.',finished:'Salida auditada',event:'EJEMPLO DE EVENTO',source:'Flujo demostrativo · sin datos de clientes',events:['Entrada asociada','Identidad EPC creada','Posición registrada','Stock comparado','Pedido en preparación','SKU y cantidad verificados','Carga consolidada','Paso registrado','Verificación final','Historial de salida']}
} as const

export function Flow({locale}:{locale:Locale}) {
  const steps=getCopy(locale).flow.steps as readonly (readonly [string,string])[]
  const t=copy[locale]
  const [active,setActive]=useState(0)
  const [playing,setPlaying]=useState(false)
  const [visible,setVisible]=useState(false)
  const [pageVisible,setPageVisible]=useState(true)
  const initialStart=useRef(false)
  const section=useRef<HTMLDivElement>(null)
  const svgId=useId().replace(/[^a-zA-Z0-9_-]/g,'')
  useEffect(()=>{
    const element=section.current; if(!element)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer=new IntersectionObserver(([entry])=>{
      setVisible(entry.isIntersecting)
      if(entry.isIntersecting&&!initialStart.current){
        initialStart.current=true
        if(!reduced.matches)setPlaying(true)
      }
    },{threshold:.18})
    const onVisibility=()=>setPageVisible(!document.hidden)
    const onReduced=()=>{if(reduced.matches)setPlaying(false)}
    observer.observe(element);document.addEventListener('visibilitychange',onVisibility);reduced.addEventListener('change',onReduced)
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',onVisibility);reduced.removeEventListener('change',onReduced)}
  },[])
  useEffect(()=>{
    if(!playing||!visible||!pageVisible||active>=steps.length-1)return
    const timer=window.setTimeout(()=>{setActive(active+1);if(active+1===steps.length-1)setPlaying(false)},3300)
    return()=>window.clearTimeout(timer)
  },[active,playing,visible,pageVisible,steps.length])
  const select=(i:number)=>{setPlaying(false);setActive(Math.min(steps.length-1,Math.max(0,i)))}
  const toggle=()=>{if(playing){setPlaying(false);return}if(active===steps.length-1)setActive(0);setPlaying(true)}
  const pos=locations[active]
  const visited=locations.slice(0,active+1).map((p,i)=>(i?'L':'M')+p.x+' '+(p.y+49)).join(' ')
  const Icon=icons[active]
  return <div ref={section} className={'journey '+(playing&&visible&&pageVisible?'is-playing':'')}>
    <div className="journey-top">
      <div><span className="journey-label">{t.map}</span><h3>{t.intro}</h3><p>{t.explain}</p></div>
      <div className="journey-controls" aria-label={t.map}>
        <button type="button" onClick={()=>select(active-1)} disabled={active===0} className="journey-icon-button" aria-label={t.back}><ArrowLeft size={20}/></button>
        <button type="button" className="journey-play" onClick={toggle}>{playing?<Pause size={18}/>:<Play size={18}/>}<span>{playing?t.pause:t.play}</span></button>
        <button type="button" onClick={()=>select(active+1)} disabled={active===steps.length-1} className="journey-icon-button" aria-label={t.next}><ArrowRight size={20}/></button>
        <button type="button" onClick={()=>select(0)} className="journey-icon-button" aria-label={t.restart}><RotateCcw size={18}/></button>
      </div>
    </div>
    <div className="journey-map">
      <svg className="journey-map-svg" viewBox="0 0 998 328" aria-hidden="true">
        <defs>
          <pattern id={'grid'+svgId} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#334b62" strokeWidth=".75" opacity=".5"/></pattern>
          <filter id={'glow'+svgId}><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect x="0" y="0" width="998" height="328" rx="10" fill={'url(#grid'+svgId+')'} opacity=".7"/>
        <path d={route} className="journey-lane" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d={route} className="journey-lane-center" fill="none" strokeWidth="1.5" strokeDasharray="7 10"/>
        <path d={visited} fill="none" stroke="#5b9cff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="journey-travelled"/>
        {locations.map((p,i)=>{const Station=icons[i];return <g key={i} transform={`translate(${p.x},${p.y})`} className={'journey-station '+(active===i?'current ':i<active?'visited':'')}>
          <rect x="-78" y="-43" width="156" height="86" rx="11" className="journey-station-box"/>
          <Station x="-15" y="-33" width="30" height="30" strokeWidth="1.65" className="journey-station-icon"/>
          <circle cx="-60" cy="-29" r="12" className="journey-number-circle"/>
          <text x="-60" y="-25" textAnchor="middle" className="journey-number">{i+1}</text>
          {i<active&&<Check x="51" y="-35" width="17" height="17" className="journey-check"/>}
          <text className="journey-station-name" y="22" textAnchor="middle">{steps[i][0].length>20?steps[i][0].split(' ').slice(0,2).join(' '):steps[i][0]}</text>
        </g>})}
        <g className="journey-token" style={{transform:`translate(${pos.x}px,${pos.y+49}px)`}}>
          <circle r="14" className="journey-token-pulse" fill="none" stroke="#9dd3ff" strokeWidth="1.5"/>
          <rect x="-17" y="-17" width="34" height="34" rx="7" fill="#8fcaff" stroke="#ddeeff" strokeWidth="1.4" filter={'url(#glow'+svgId+')'}/>
          <Box x="-11" y="-11" width="22" height="22" color="#0a2037" strokeWidth="2"/>
        </g>
      </svg>
      <div className="journey-legend"><span><i className="journey-legend-current"/>{t.legend}</span><span><i className="journey-legend-visited"/>{t.done}</span></div>
    </div>
    <div className="journey-detail" aria-live={playing?'off':'polite'}>
      <div className="journey-detail-icon"><Icon size={32}/></div>
      <div className="journey-detail-copy"><span className="journey-label">{t.step} {active+1} {t.of} {steps.length}</span><h4>{steps[active][0]}</h4><p>{descriptions[locale][active]}</p></div>
      <div className="journey-event"><span>{t.event}</span><strong><ClipboardCheck size={18}/>{t.events[active]}</strong><div role="progressbar" aria-label={t.step} aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={active+1} className="journey-progress"><i style={{width:`${(active+1)/steps.length*100}%`}}/></div></div>
    </div>
    <div className="journey-step-grid" aria-label={t.explain}>
      {steps.map((step,i)=><button type="button" key={i} onClick={()=>select(i)} aria-pressed={i===active} className={'journey-step '+(i===active?'is-current':i<active?'is-visited':'')}><span>{String(i+1).padStart(2,'0')}</span><strong>{step[0]}</strong></button>)}
    </div>
    <small className="journey-disclaimer">{t.source}</small>
  </div>
}
