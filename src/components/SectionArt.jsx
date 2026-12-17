import './SectionArt.scss'

function AboutArt() {
  return <><span className="section-art__planet" /><span className="section-art__ring" /><span className="section-art__ring section-art__ring--second" /><i className="section-art__moon" /><i className="section-art__star">✦</i></>
}

function SkillsArt() {
  return <><span className="section-art__tile section-art__tile--one">JS</span><span className="section-art__tile section-art__tile--two">&lt;/&gt;</span><span className="section-art__tile section-art__tile--three">DB</span><i className="section-art__spark">✳</i></>
}

function ProjectsArt() {
  return <><div className="section-art__window section-art__window--back" /><div className="section-art__window"><div className="section-art__window-bar"><i /><i /><i /></div><div className="section-art__window-image" /><div className="section-art__window-lines"><i /><i /><i /></div></div><span className="section-art__cursor">↗</span></>
}

function EducationArt() {
  return <><span className="section-art__book section-art__book--bottom" /><span className="section-art__book section-art__book--middle" /><span className="section-art__book section-art__book--top" /><span className="section-art__medal"><i>✦</i></span></>
}

function ContactArt() {
  return <><div className="section-art__envelope"><i className="section-art__envelope-flap" /><i className="section-art__envelope-fold" /></div><span className="section-art__message"><i /><i /><i /></span><span className="section-art__mail-spark">✦</span></>
}

const art = { about: AboutArt, skills: SkillsArt, projects: ProjectsArt, education: EducationArt, contact: ContactArt }

export default function SectionArt({ variant }) {
  const Illustration = art[variant]
  if (!Illustration) return null
  return <div className={`section-art section-art--${variant}`} aria-hidden="true"><Illustration /></div>
}
