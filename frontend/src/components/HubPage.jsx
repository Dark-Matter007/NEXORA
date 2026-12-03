import { Star, ArrowLeft, ArrowUpRight, Construction, Activity, Feather, Users, Link2, Play, Smile, Shield, Trophy, Fingerprint, BarChart3, MessageCircle, BookOpen, Folder, CalendarDays, Sparkles, Music, Gamepad2, Code2, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getHubById } from '../utils/hubConfig'
import useAppStore from '../stores/useAppStore'

const art = {
  social: [['social',Users],['communication',Activity],['creator',Feather],['community',Users],['developer',Link2],['gaming',Play],['social',Smile],['creator',Shield],['productivity',Trophy],['ai',Fingerprint],['developer',BarChart3]],
  communication: [['communication',MessageCircle],['social',Users],['music',Music],['files',Folder]],
  community: [['community',Users],['social',Users],['communication',MessageCircle],['developer',Fingerprint]],
  gaming: [['gaming',Gamepad2],['files',Folder],['events',Trophy],['productivity',BarChart3],['community',Users]],
  music: [['music',Music],['files',Layers],['communication',Play],['social',Users]],
  creator: [['events',CalendarDays],['learning',Feather],['creator',Folder],['developer',BarChart3]],
  developer: [['developer',Code2],['files',Layers],['community',Link2],['knowledge',BookOpen]],
  productivity: [['productivity',Layers],['knowledge',Feather],['events',CalendarDays],['developer',Layers],['community',Trophy],['productivity',Activity]],
  learning: [['learning',BookOpen],['files',Layers],['knowledge',BarChart3],['productivity',Activity]],
  ai: [['ai',MessageCircle],['knowledge',BookOpen],['creator',Feather],['developer',Sparkles]],
  files: [['files',Folder],['files',Layers],['creator',BookOpen],['communication',Link2]],
  knowledge: [['knowledge',Link2],['learning',BookOpen],['files',Folder],['creator',Feather]],
  events: [['events',CalendarDays],['creator',Sparkles],['social',Users],['productivity',Activity]],
}
export default function HubPage({ hubId }) {
  const hub = getHubById(hubId)
  const favorites = useAppStore(s => s.favoriteHubs)
  const toggleFavorite = useAppStore(s => s.toggleFavoriteHub)
  if (!hub) return <Link to="/workspace">Return to workspace</Link>
  const Icon = hub.icon
  const saved = favorites.includes(hubId)
  return <div className="nexora-hub-page sculpture-hub" data-hub={hubId} style={{'--hub-color':hub.color}}>
    <div className="nexora-breadcrumb"><Link to="/workspace">Workspace</Link><span>/</span><span>{hub.name}</span></div>
    <section className="nexora-hub-hero sculpture-banner">
      <img src={`/artworks/sculpture/${hubId}.webp`} alt="" className="sculpture-banner-art" />
      <div className="nexora-hub-hero-content"><div className="nexora-hub-large-icon"><Icon size={30}/></div><div className="nexora-eyebrow">THE NEXORA COLLECTION</div><h1>{hub.name} Hub</h1><p>{hub.description}</p></div>
      <button type="button" className="nexora-secondary-button" aria-pressed={saved} onClick={()=>toggleFavorite(hubId)}><Star size={18} fill={saved?'currentColor':'none'}/>{saved?'Favorited':'Add to favorites'}</button>
    </section>
    <div className="sculpture-development"><Construction size={17}/><span>Development preview · Features below are planned, not yet interactive.</span></div>
    <section className="nexora-section"><div className="nexora-section-heading"><div><div className="nexora-eyebrow">THE COLLECTION</div><h2>Explore capabilities</h2></div><span className="nexora-count">{hub.features.length} features</span></div>
      <div className="nexora-feature-grid sculpture-grid">{hub.features.map((feature,i)=>{const [image,FeatureIcon]=art[hubId]?.[i]||[hubId,Icon];return <article className="nexora-feature-card sculpture-feature" data-type={image} key={feature}><img src={`/artworks/sculpture/${image}.webp`} alt="" loading="lazy"/><div className="sculpture-feature-content"><div className="sculpture-feature-top"><span>{String(i+1).padStart(2,'0')}</span><FeatureIcon size={24}/></div><h3>{feature}</h3><div className="sculpture-feature-bottom"><span>Planned capability</span><ArrowUpRight size={16}/></div></div></article>})}</div>
    </section><Link className="nexora-secondary-button" to="/workspace"><ArrowLeft size={18}/> Back to workspace</Link>
  </div>
}
