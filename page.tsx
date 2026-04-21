'use client'

import Image from 'next/image'
import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Car,
  Search,
  PlusCircle,
  MessageCircle,
  LayoutDashboard,
  Globe,
  Heart,
  Gauge,
  Calendar,
  Fuel,
  MapPin,
  Shield,
  Star,
  ChevronRight,
  SlidersHorizontal,
  Bell,
  User,
  Menu,
  X,
  Upload,
  CheckCircle2,
} from 'lucide-react'

const vehiclesSeed = [
  {
    id: 1,
    title: 'Audi A6 3.0 TDI Quattro',
    brand: 'Audi',
    model: 'A6',
    price: 18990,
    year: 2017,
    km: 142000,
    fuel: 'Diesel',
    transmission: 'Automatik',
    location: 'Osnabrück',
    sellerType: 'Händler',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    score: 92,
    description: 'Sehr gepflegter Audi A6 mit umfangreicher Ausstattung, S-Line Exterieur, Navi, Leder und Rückfahrkamera.',
  },
  {
    id: 2,
    title: 'BMW 520d Touring',
    brand: 'BMW',
    model: '5er',
    price: 16450,
    year: 2018,
    km: 168300,
    fuel: 'Diesel',
    transmission: 'Automatik',
    location: 'Münster',
    sellerType: 'Privat',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    score: 86,
    description: 'Familienfreundlicher Touring mit guter Historie, sparsamem Motor und komfortabler Ausstattung.',
  },
  {
    id: 3,
    title: 'Mercedes C220 d AMG Line',
    brand: 'Mercedes',
    model: 'C-Klasse',
    price: 21900,
    year: 2019,
    km: 119800,
    fuel: 'Diesel',
    transmission: 'Automatik',
    location: 'Bielefeld',
    sellerType: 'Händler',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    score: 95,
    description: 'Sportliche C-Klasse mit AMG Line, digitalem Cockpit, LED und gepflegtem Innenraum.',
  }
]

const translations = {
  de: {
    brand: 'Auto61',
    subtitle: 'Der moderne Fahrzeugmarkt für Händler und Privatkunden',
    navHome: 'Start',
    navSearch: 'Suche',
    navSell: 'Inserat erstellen',
    navChat: 'Chat',
    navAdmin: 'Admin',
    heroTitle: 'Finde dein nächstes Auto oder verkaufe es smarter.',
    heroText: 'Dark-Mode Fahrzeugplattform mit intelligenter Suche, KI-Inseraten und zweisprachigem Erlebnis.',
    ctaPrimary: 'Fahrzeuge suchen',
    ctaSecondary: 'Inserat erstellen',
    searchTitle: 'Fahrzeugsuche',
    searchText: 'Suche nach Marke, Modell oder Ort.',
    keyword: 'Suchbegriff',
    location: 'Ort',
    searchBtn: 'Jetzt suchen',
    featured: 'Empfohlen',
    details: 'Details',
    km: 'km',
    createTitle: 'Inserat in Minuten erstellen',
    createText: 'Fahrzeugdaten, Bilder und Beschreibung eingeben.',
    vehicleTitle: 'Titel',
    price: 'Preis',
    description: 'Beschreibung',
    upload: 'Bilder hochladen',
    publish: 'Inserat veröffentlichen',
    chatTitle: 'Käufer- & Händlerchat',
    chatText: 'Kommunikation direkt auf der Plattform.',
    publishDone: 'Inserat erfolgreich vorbereitet',
    language: 'Sprache',
    messages: 'Nachrichten',
    bookmark: 'Merken'
  },
  en: {
    brand: 'Auto61',
    subtitle: 'The modern vehicle marketplace for dealers and private sellers',
    navHome: 'Home',
    navSearch: 'Search',
    navSell: 'Create listing',
    navChat: 'Chat',
    navAdmin: 'Admin',
    heroTitle: 'Find your next car or sell it smarter.',
    heroText: 'Dark-mode vehicle platform with smart search, AI-powered listings, and a bilingual experience.',
    ctaPrimary: 'Search vehicles',
    ctaSecondary: 'Create listing',
    searchTitle: 'Vehicle search',
    searchText: 'Search by brand, model, or location.',
    keyword: 'Keyword',
    location: 'Location',
    searchBtn: 'Search now',
    featured: 'Featured',
    details: 'Details',
    km: 'km',
    createTitle: 'Create a listing in minutes',
    createText: 'Enter vehicle data, photos, and description.',
    vehicleTitle: 'Title',
    price: 'Price',
    description: 'Description',
    upload: 'Upload images',
    publish: 'Publish listing',
    chatTitle: 'Buyer & dealer chat',
    chatText: 'Communicate directly on the platform.',
    publishDone: 'Listing prepared successfully',
    language: 'Language',
    messages: 'Messages',
    bookmark: 'Save'
  },
} as const

function Box({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-white/10 bg-white/5 ${className}`}>{children}</div>
}

function PrimaryButton({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode; className?: string }) {
  return <button className={`rounded-2xl px-4 py-3 bg-white text-black font-medium ${className}`} {...props}>{children}</button>
}

function SecondaryButton({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode; className?: string }) {
  return <button className={`rounded-2xl px-4 py-3 border border-white/10 bg-transparent text-white font-medium ${className}`} {...props}>{children}</button>
}

export default function Page() {
  const [lang, setLang] = useState<'de' | 'en'>('de')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'sell' | 'chat' | 'admin'>('home')
  const [selectedVehicle, setSelectedVehicle] = useState(vehiclesSeed[0])
  const [filters, setFilters] = useState({ keyword: '', location: '' })
  const [listingForm, setListingForm] = useState({ title: '', price: '', description: '' })
  const [published, setPublished] = useState(false)

  const t = translations[lang]

  const filteredVehicles = useMemo(() => {
    return vehiclesSeed.filter((v) => {
      const keywordMatch = !filters.keyword || `${v.brand} ${v.model} ${v.title}`.toLowerCase().includes(filters.keyword.toLowerCase())
      const locationMatch = !filters.location || v.location.toLowerCase().includes(filters.location.toLowerCase())
      return keywordMatch && locationMatch
    })
  }, [filters])

  const navItems = [
    { key: 'home', label: t.navHome, icon: Car },
    { key: 'search', label: t.navSearch, icon: Search },
    { key: 'sell', label: t.navSell, icon: PlusCircle },
    { key: 'chat', label: t.navChat, icon: MessageCircle },
    { key: 'admin', label: t.navAdmin, icon: LayoutDashboard },
  ] as const

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white text-black p-3 font-black tracking-tight">A61</div>
              <div>
                <div className="text-xl font-bold">{t.brand}</div>
                <div className="text-sm text-zinc-400">{t.subtitle}</div>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <SecondaryButton key={item.key} className={activeTab === item.key ? '!bg-white !text-black' : ''} onClick={() => setActiveTab(item.key)}>
                    <span className="flex items-center gap-2"><Icon className="h-4 w-4" />{item.label}</span>
                  </SecondaryButton>
                )
              })}
            </nav>
            <div className="hidden lg:flex items-center gap-2">
              <SecondaryButton onClick={() => setLang(lang === 'de' ? 'en' : 'de')}><span className="flex items-center gap-2"><Globe className="h-4 w-4" />{t.language}: {lang.toUpperCase()}</span></SecondaryButton>
              <SecondaryButton><Bell className="h-4 w-4" /></SecondaryButton>
              <PrimaryButton><span className="flex items-center gap-2"><User className="h-4 w-4" />Login</span></PrimaryButton>
            </div>
            <SecondaryButton className="lg:hidden" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</SecondaryButton>
          </div>
          {mobileMenu && (
            <div className="mt-4 grid gap-2 lg:hidden">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <SecondaryButton key={item.key} className="justify-start" onClick={() => { setActiveTab(item.key); setMobileMenu(false) }}>
                    <span className="flex items-center gap-2"><Icon className="h-4 w-4" />{item.label}</span>
                  </SecondaryButton>
                )
              })}
            </div>
          )}
        </header>

        {activeTab === 'home' && (
          <div className="space-y-8">
            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-stretch">
              <Box className="bg-gradient-to-br from-zinc-900 to-zinc-950 overflow-hidden">
                <div className="p-8 lg:p-10">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
                    <span className="mb-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-medium text-black">Auto61 MVP</span>
                    <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight">{t.heroTitle}</h1>
                    <p className="mt-4 text-lg text-zinc-300">{t.heroText}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <PrimaryButton onClick={() => setActiveTab('search')}><span className="flex items-center gap-2"><Search className="h-5 w-5" />{t.ctaPrimary}</span></PrimaryButton>
                      <SecondaryButton onClick={() => setActiveTab('sell')}><span className="flex items-center gap-2"><PlusCircle className="h-5 w-5" />{t.ctaSecondary}</span></SecondaryButton>
                    </div>
                  </motion.div>
                </div>
              </Box>
              <Box>
                <div className="p-6 space-y-4">
                  <h2 className="text-xl font-bold">{t.searchTitle}</h2>
                  <p className="text-sm text-zinc-400">{t.searchText}</p>
                  <input placeholder={t.keyword} value={filters.keyword} onChange={(e) => setFilters({ ...filters, keyword: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-zinc-900 p-3 text-white" />
                  <input placeholder={t.location} value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-zinc-900 p-3 text-white" />
                  <PrimaryButton className="w-full" onClick={() => setActiveTab('search')}><span className="flex items-center justify-center gap-2"><SlidersHorizontal className="h-4 w-4" />{t.searchBtn}</span></PrimaryButton>
                </div>
              </Box>
            </section>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                [Car, 'Aktive Fahrzeuge', '12,480'],
                [Shield, 'Händler', '1,240'],
                [Star, 'Monatliche Aufrufe', '480K'],
                [Globe, 'Sprachen', '2'],
              ].map(([Icon, label, value], idx) => (
                <Box key={idx}><div className="p-5 flex items-center gap-4"><div className="rounded-2xl bg-white/10 p-3">{React.createElement(Icon as any, { className: 'h-5 w-5' })}</div><div><div className="text-2xl font-bold">{value as string}</div><div className="text-sm text-zinc-400">{label as string}</div></div></div></Box>
              ))}
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Top Listings</h2>
                <SecondaryButton onClick={() => setActiveTab('search')}><span className="flex items-center gap-1">{t.navSearch}<ChevronRight className="h-4 w-4" /></span></SecondaryButton>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {vehiclesSeed.map((vehicle) => (
                  <Box key={vehicle.id} className="overflow-hidden bg-zinc-900/80">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image src={vehicle.image} alt={vehicle.title} fill className="object-cover" />
                      <div className="absolute left-3 top-3 flex gap-2">
                        {vehicle.featured && <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">{t.featured}</span>}
                        <span className="rounded-full bg-black/60 px-3 py-1 text-xs">{vehicle.sellerType}</span>
                      </div>
                      <button className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white"><Heart className="h-4 w-4" /></button>
                    </div>
                    <div className="p-5 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold leading-tight">{vehicle.title}</h3>
                          <p className="text-sm text-zinc-400">{vehicle.description}</p>
                        </div>
                        <div className="text-right font-bold text-xl">€{vehicle.price.toLocaleString()}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300">
                        <div className="flex items-center gap-2"><Calendar className="h-4 w-4" />{vehicle.year}</div>
                        <div className="flex items-center gap-2"><Gauge className="h-4 w-4" />{vehicle.km.toLocaleString()} {t.km}</div>
                        <div className="flex items-center gap-2"><Fuel className="h-4 w-4" />{vehicle.fuel}</div>
                        <div className="flex items-center gap-2"><MapPin className="h-4 w-4" />{vehicle.location}</div>
                      </div>
                      <div className="flex gap-2">
                        <PrimaryButton className="flex-1" onClick={() => { setSelectedVehicle(vehicle); setActiveTab('search') }}>{t.details}</PrimaryButton>
                        <SecondaryButton className="flex-1">ab 249€/Monat</SecondaryButton>
                      </div>
                    </div>
                  </Box>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="space-y-6">
            <Box className="overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[280px]"><Image src={selectedVehicle.image} alt={selectedVehicle.title} fill className="object-cover" /></div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-2xl font-bold">{selectedVehicle.title}</div>
                      <div className="mt-1 text-zinc-400">{selectedVehicle.location} • {selectedVehicle.sellerType}</div>
                    </div>
                    <div className="text-3xl font-black">€{selectedVehicle.price.toLocaleString()}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300">
                    <div>{selectedVehicle.year}</div>
                    <div>{selectedVehicle.km.toLocaleString()} {t.km}</div>
                    <div>{selectedVehicle.fuel}</div>
                    <div>{selectedVehicle.transmission}</div>
                  </div>
                  <p className="text-zinc-300">{selectedVehicle.description}</p>
                  <div className="flex gap-3">
                    <PrimaryButton><span className="flex items-center gap-2"><MessageCircle className="h-4 w-4" />{t.messages}</span></PrimaryButton>
                    <SecondaryButton><span className="flex items-center gap-2"><Heart className="h-4 w-4" />{t.bookmark}</span></SecondaryButton>
                  </div>
                </div>
              </div>
            </Box>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredVehicles.map((vehicle) => (
                <Box key={vehicle.id} className="overflow-hidden bg-zinc-900/80">
                  <div className="relative h-48 w-full overflow-hidden"><Image src={vehicle.image} alt={vehicle.title} fill className="object-cover" /></div>
                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-4"><h3 className="text-lg font-semibold leading-tight">{vehicle.title}</h3><div className="text-right font-bold text-xl">€{vehicle.price.toLocaleString()}</div></div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300"><div>{vehicle.year}</div><div>{vehicle.km.toLocaleString()} {t.km}</div><div>{vehicle.fuel}</div><div>{vehicle.location}</div></div>
                    <PrimaryButton className="w-full" onClick={() => setSelectedVehicle(vehicle)}>{t.details}</PrimaryButton>
                  </div>
                </Box>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sell' && (
          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <Box>
              <div className="p-6 space-y-4">
                <h2 className="text-xl font-bold">{t.createTitle}</h2>
                <p className="text-sm text-zinc-400">{t.createText}</p>
                <input placeholder={t.vehicleTitle} value={listingForm.title} onChange={(e) => setListingForm({ ...listingForm, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-zinc-900 p-3 text-white" />
                <input placeholder={t.price} value={listingForm.price} onChange={(e) => setListingForm({ ...listingForm, price: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-zinc-900 p-3 text-white" />
                <textarea placeholder={t.description} value={listingForm.description} onChange={(e) => setListingForm({ ...listingForm, description: e.target.value })} className="min-h-[180px] w-full rounded-2xl border border-white/10 bg-zinc-900 p-3 text-white" />
                <SecondaryButton className="w-full"><span className="flex items-center justify-center gap-2"><Upload className="h-4 w-4" />{t.upload}</span></SecondaryButton>
                <PrimaryButton className="w-full" onClick={() => setPublished(true)}>{t.publish}</PrimaryButton>
                {published && <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-300 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{t.publishDone}</div>}
              </div>
            </Box>
            <Box className="bg-zinc-900/80">
              <div className="p-6 space-y-4">
                <h2 className="text-xl font-bold">KI-Vorschau</h2>
                <div className="rounded-2xl bg-white/5 p-5 text-zinc-200">
                  <div className="font-semibold">{listingForm.title || 'Audi A6 3.0 TDI Quattro'}</div>
                  <div className="mt-2 text-sm text-zinc-400">€{listingForm.price || '18.990'}</div>
                  <p className="mt-4 text-sm leading-6">{listingForm.description || 'Gepflegtes Fahrzeug mit attraktivem Preis-Leistungs-Verhältnis und professionellem Eindruck.'}</p>
                </div>
              </div>
            </Box>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <Box>
              <div className="p-6 space-y-3">
                <h2 className="text-xl font-bold">{t.chatTitle}</h2>
                <p className="text-sm text-zinc-400">{t.chatText}</p>
                {['Audi A6 Anfrage', 'BMW 520d Finanzierung', 'Mercedes Probefahrt'].map((thread, i) => (
                  <button key={thread} className={`w-full rounded-2xl p-4 text-left ${i === 0 ? 'bg-white text-black' : 'bg-zinc-900 text-white'}`}>
                    <div className="font-medium">{thread}</div>
                    <div className="text-sm opacity-70">Letzte Nachricht vor 2 Std.</div>
                  </button>
                ))}
              </div>
            </Box>
            <Box className="bg-zinc-900/80">
              <div className="p-6 space-y-4">
                <h2 className="text-xl font-bold">Audi A6 Anfrage</h2>
                <div className="flex justify-start"><div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-white/10 p-4 text-sm">Hallo, ist das Fahrzeug noch verfügbar?</div></div>
                <div className="flex justify-end"><div className="max-w-[75%] rounded-2xl rounded-br-sm bg-white text-black p-4 text-sm">Ja, das Auto ist noch da. Möchten Sie einen Termin zur Besichtigung?</div></div>
                <div className="flex gap-3 pt-4"><input placeholder="Nachricht schreiben..." className="w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-white" /><PrimaryButton>Senden</PrimaryButton></div>
              </div>
            </Box>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                [MessageCircle, 'Neue Leads', '184'],
                [Car, 'Aktive Anzeigen', '12,480'],
                [Shield, 'Verifizierte Händler', '1,240'],
                [Star, 'Conversion', '4.8%'],
              ].map(([Icon, label, value], idx) => (
                <Box key={idx}><div className="p-5 flex items-center gap-4"><div className="rounded-2xl bg-white/10 p-3">{React.createElement(Icon as any, { className: 'h-5 w-5' })}</div><div><div className="text-2xl font-bold">{value as string}</div><div className="text-sm text-zinc-400">{label as string}</div></div></div></Box>
              ))}
            </div>
            <Box><div className="p-6 space-y-4"><h2 className="text-xl font-bold">Roadmap</h2><div className="rounded-2xl bg-zinc-900 p-4">1. Datenbank für Fahrzeuge, Nutzer und Händler</div><div className="rounded-2xl bg-zinc-900 p-4">2. Login, Favoriten und Profile</div><div className="rounded-2xl bg-zinc-900 p-4">3. VIN/API und KI-Inserate</div><div className="rounded-2xl bg-zinc-900 p-4">4. Bezahlsystem für Premium-Anzeigen</div></div></Box>
          </div>
        )}
      </div>
    </div>
  )
}
