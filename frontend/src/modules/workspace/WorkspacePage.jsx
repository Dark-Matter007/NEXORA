import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Star, ArrowUpRight, Users, Globe, Clapperboard } from 'lucide-react'
import { hubs } from '../../utils/hubConfig'
import useAppStore from '../../stores/useAppStore'
import ThemeToggle from '../../components/ThemeToggle'
import NotificationMenu from '../../components/NotificationMenu'
import ProfileMenu from '../../components/ProfileMenu'
import SystemStatus from '../../components/SystemStatus'

const artworks = [
  { id: 'social', image: 'social-art.webp', alt: 'Monochrome botanical illustration', label: 'Discover people' },
  { id: 'community', image: 'community-art.webp', alt: 'Crimson mountains with swirling clouds', label: 'Explore communities' },
  { id: 'creator', image: 'creator-art.webp', alt: 'Multicolored painted portrait', label: 'Create your world' },
]
const groups = [['social','community','creator'],['communication','gaming','music'],['developer','productivity','learning'],['ai','files','knowledge'],['events']]

export default function WorkspacePage() {
  const [edition,setEdition] = useState(0)
  const openSearch = useAppStore(s => s.setCommandPaletteOpen)
  const favorites = useAppStore(s => s.favoriteHubs)
  const recent = useAppStore(s => s.recentHubs)
  const toggleFavorite = useAppStore(s => s.toggleFavoriteHub)
  const items = groups[edition].map((id,i) => ({...artworks[i], id, image: edition === 0 ? artworks[i].image : `sculpture/${id}.webp`, alt: edition === 0 ? artworks[i].alt : `${hubs.find(h => h.id === id).name} sculpture`, label: edition === 0 ? artworks[i].label : hubs.find(h => h.id === id).name + ' hub'}))
  const otherHubs = hubs
  return (
    <div className="ed-layout">
      <aside className="ed-rail">
        <Link to="/workspace" className="ed-wordmark">NEXORA<span>THE DIGITAL EDITION</span></Link>
        <div className="ed-rail-copy"><small>A DIGITAL ECOSYSTEM</small><p>Connect, Create<br />& Discover<br />Your World.</p><span /></div>
        <nav className="ed-rail-links" aria-label="Quick links"><Link to="/social"><Users size={18}/> Social</Link><Link to="/community"><Globe size={18}/> Community</Link><Link to="/creator"><Clapperboard size={18}/> Creator</Link></nav>
      </aside>
      <div className="ed-canvas">
        <header className="ed-header"><nav aria-label="Featured navigation"><a href="#ecosystem">Explore</a><Link to="/creator">Creators</Link><Link to="/community" className="ed-current">Community</Link><a href="#about-nexora">About</a><button type="button" aria-label="Search hubs" title="Search (Ctrl+K)" onClick={() => openSearch(true)}><Search size={21}/></button></nav></header>
        <section className="ed-stage" aria-label="Featured hubs">
          <div className="ed-intro"><h1>NEXORA —<br />Your Entire Digital World.<br />One Platform.</h1><p>A curated space to connect, create, learn and discover — bringing your digital experiences together in one place.</p><button className="ed-explore" type="button" onClick={() => openSearch(true)}><span/>Explore NEXORA <ArrowRight size={19}/></button></div>
          <div className="ed-gallery" key={edition}>
            {items.map((item,i) => <Link className={`ed-art ed-art-${i+1}`} to={`/${item.id}`} key={item.id}><div className="ed-art-image"><img src={`/artworks/${item.image}`} alt={item.alt}/></div><div className="ed-art-caption"><span>0{i+1}<small>/0{items.length}</small></span><i/><strong>{item.label}</strong></div></Link>)}
          </div>
          <div className="ed-next"><div className="ed-progress" aria-label={`Collection ${edition+1} of ${groups.length}`}><span style={{width:`${100/groups.length}%`,left:`${edition*100/groups.length}%`}}/></div><button type="button" onClick={() => setEdition((edition+1)%groups.length)}>Next <ArrowRight size={23}/></button></div>
        </section>
        <section className="ed-directory" id="ecosystem"><div className="ed-directory-head"><div><small>THE DIRECTORY / 01—14</small><h2>Explore the ecosystem.</h2></div><div className="ed-tools"><ThemeToggle/><NotificationMenu/><ProfileMenu/></div></div><SystemStatus/>
          {recent.some(id => id !== 'workspace') && <div className="ed-recent"><small>RECENTLY VISITED</small>{recent.filter(id => id !== 'workspace').map(id => hubs.find(h => h.id === id)).filter(Boolean).map(h => <Link key={h.id} to={h.path}>{h.name} <ArrowUpRight size={14}/></Link>)}</div>}
          <div className="ed-hub-grid">{otherHubs.map((hub,i) => {const Icon=hub.icon;const saved=favorites.includes(hub.id);return <article className="ed-hub" key={hub.id} style={{'--hub-color':hub.color}}><img className="ed-hub-art" src={`/artworks/sculpture/${hub.id}.webp`} alt="" loading="lazy"/><div className="ed-hub-top"><span className="ed-hub-index">{String(i+1).padStart(2,'0')}</span><button type="button" aria-label={`${saved?'Remove':'Add'} ${hub.name} ${saved?'from':'to'} favorites`} aria-pressed={saved} onClick={() => toggleFavorite(hub.id)}><Star size={19} fill={saved?'currentColor':'none'}/></button></div><Link to={hub.path}><Icon size={30}/><h3>{hub.name}</h3><p>{hub.description}</p><span className="ed-hub-action">Explore <ArrowUpRight size={17}/></span><small className="ed-hub-count">{hub.features.length} planned capabilities</small></Link></article>})}</div>
        </section><footer id="about-nexora" className="ed-footer"><strong>NEXORA</strong><span>Your entire digital world. One platform.</span><small>Development preview · v0.0.1</small></footer>
      </div>
    </div>
  )
}
