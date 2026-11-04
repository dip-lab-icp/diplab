import { useState, useMemo } from 'react'
import { ExternalLink, Search, X } from 'lucide-react'
import MemberCard from '../components/MemberCard'
import AlumniCard from '../components/AlumniCard'
import PageHeader from '../components/PageHeader'
import GoogleScholarIcon from '../components/GoogleScholarIcon'
import { asset } from '../lib/site'
import { principalInvestigator, researchAssistants, alumni } from '../data/members'

export default function Members() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAlumni = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return alumni
    return alumni.filter((a) => {
      return (
        a.name.toLowerCase().includes(q) ||
        (a.designation && a.designation.toLowerCase().includes(q)) ||
        (a.batch && a.batch.toLowerCase().includes(q)) ||
        (a.education && a.education.toLowerCase().includes(q)) ||
        (a.thesis && a.thesis.toLowerCase().includes(q))
      )
    })
  }, [searchQuery])

  return (
    <div>
      <PageHeader
        kicker="People"
        title="Lab members"
        description="Researchers, assistants, and alumni working on computer vision, deep learning, and intelligent visual systems at DIP Lab."
      />

      {/* Principal Investigator */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Leadership</p>
        <h2 className="section-heading">Principal investigator</h2>
        <div className="mt-8 overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card">
          <div className="grid items-center md:grid-cols-[260px_1fr]">
            <div className="h-full bg-navy/5">
              <img
                src={asset(principalInvestigator.image)}
                alt={`Portrait of ${principalInvestigator.name}`}
                width="640"
                height="800"
                className="h-72 w-full object-cover object-[center_18%] md:h-full md:min-h-[20rem]"
              />
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <h3 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                {principalInvestigator.name}
              </h3>
              <p className="mt-1 font-semibold text-brand">{principalInvestigator.role}</p>
              <p className="mt-1 text-sm text-muted">{principalInvestigator.affiliation}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                Founder and Head of the Digital Image Processing Lab at Islamia College
                Peshawar. Leading research in computer vision, medical image analysis, video
                summarization, and multimodal deep learning.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {principalInvestigator.website && (
                  <a
                    href={principalInvestigator.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy"
                  >
                    Personal website
                    <ExternalLink size={15} />
                  </a>
                )}
                {principalInvestigator.scholarUrl && (
                  <a
                    href={principalInvestigator.scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-paper px-6 py-3 text-sm font-semibold text-navy transition-all hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <GoogleScholarIcon size={16} />
                    <span>Google Scholar</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Assistants */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Team</p>
              <h2 className="section-heading">Research assistants</h2>
              <p className="mt-2 text-sm text-muted">
                Graduate and undergraduate researchers actively contributing to DIP Lab projects.
              </p>
            </div>
            <span className="self-start rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand sm:self-auto">
              {researchAssistants.length} Researchers
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {researchAssistants.map((member) => (
              <MemberCard key={member.name} member={member} showThesis={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Section */}
      <section className="border-t border-navy/10 bg-paper py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Alumni Network</p>
              <h2 className="section-heading">Lab alumni</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                Former members and graduates of DIP Lab now serving as professors, scientists,
                engineers, and researchers at top global universities and industry leaders.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white">
                {filteredAlumni.length} {filteredAlumni.length === 1 ? 'Alumnus' : 'Alumni'}
              </span>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-8 flex max-w-md items-center gap-2 rounded-2xl border border-navy/10 bg-white px-4 py-2.5 shadow-sm transition-all focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
            <Search size={18} className="text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, university, or batch (e.g., SKKU, 2020)..."
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="rounded-full p-1 text-muted hover:bg-paper hover:text-navy"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Alumni Grid */}
          {filteredAlumni.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAlumni.map((alumnus) => (
                <AlumniCard key={`${alumnus.name}-${alumnus.batch}`} alumnus={alumnus} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-navy/10 bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-navy">No alumni found</p>
              <p className="mt-1 text-sm text-muted">
                No alumni matched &ldquo;{searchQuery}&rdquo;. Try another name, university, or batch.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="btn-navy mt-4 text-xs"
              >
                Reset search filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Join the Team */}
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold">Join the team</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            We welcome motivated researchers and students interested in artificial
            intelligence, computer vision, and visual understanding.
          </p>
          <a href="mailto:muhammad.sajjad@icp.edu.pk" className="btn-primary mt-8">
            Contact us
          </a>
        </div>
      </section>
    </div>
  )
}
