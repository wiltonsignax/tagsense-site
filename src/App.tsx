import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { routeSlugs, modules, type Locale, type ModuleKey } from './content/site'
import { HomePage } from './pages/HomePage'
const PlatformPage = lazy(() => import('./pages/PlatformPage').then(m => ({default:m.PlatformPage})))
const ModulePage = lazy(() => import('./pages/ModulePage').then(m => ({default:m.ModulePage})))
const HowPage = lazy(() => import('./pages/HowPage').then(m => ({default:m.HowPage})))
const TechnologyPage = lazy(() => import('./pages/TechnologyPage').then(m => ({default:m.TechnologyPage})))
const BenefitsPage = lazy(() => import('./pages/BenefitsPage').then(m => ({default:m.BenefitsPage})))
const ImplementationPage = lazy(() => import('./pages/ImplementationPage').then(m => ({default:m.ImplementationPage})))
const InvestorsPage = lazy(() => import('./pages/InvestorsPage').then(m => ({default:m.InvestorsPage})))
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({default:m.AboutPage})))
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({default:m.ContactPage})))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({default:m.NotFoundPage})))

function LocaleApp({locale}:{locale:Locale}) {
  const s=routeSlugs[locale]
  return <Layout locale={locale}>
    <Suspense fallback={<div className="ts-route-loading" role="status" aria-label={locale==='pt'?'Carregando':locale==='en'?'Loading':'Cargando'}><span/></div>}>
    <Routes>
      <Route index element={<HomePage locale={locale}/>}/>
      <Route path={s.platform} element={<PlatformPage locale={locale}/>}/>
      <Route path={s.how} element={<HowPage locale={locale}/>}/>
      <Route path={s.technology} element={<TechnologyPage locale={locale}/>}/>
      <Route path={s.benefits} element={<BenefitsPage locale={locale}/>}/>
      <Route path={s.implementation} element={<ImplementationPage locale={locale}/>}/>
      <Route path={s.investors} element={<InvestorsPage locale={locale}/>}/>
      <Route path={s.about} element={<AboutPage locale={locale}/>}/>
      <Route path={s.contact} element={<ContactPage locale={locale}/>}/>
      {modules.map((m:ModuleKey)=><Route key={m} path={`${s.modules}/${m}`} element={<ModulePage locale={locale} module={m}/>}/>)}
      <Route path="*" element={<NotFoundPage locale={locale}/>}/>
    </Routes>
    </Suspense>
  </Layout>
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/pt/" replace/>}/>
    <Route path="/pt/*" element={<LocaleApp locale="pt"/>}/>
    <Route path="/en/*" element={<LocaleApp locale="en"/>}/>
    <Route path="/es/*" element={<LocaleApp locale="es"/>}/>
    <Route path="*" element={<Navigate to="/pt/" replace/>}/>
  </Routes>
}
