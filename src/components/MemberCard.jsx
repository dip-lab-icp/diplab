import { ExternalLink, Github, Globe, BookOpen } from 'lucide-react'
import GoogleScholarIcon from './GoogleScholarIcon'

function initials(name) {
  return name
    .split(' ')
    .filter((part) => part && !['Dr.', 'Dr'].includes(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function MemberCard({ member, showThesis = false }) {
  const hasLinks = Boolean(member.scholar || member.github || member.website)

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
      {/* Avatar */}
      <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-navy via-navy to-brand text-xl font-heading font-bold text-white shadow-md ring-4 ring-brand/10 transition-all duration-300 group-hover:scale-105 group-hover:ring-brand/30">
        {initials(member.name)}
      </div>

      {/* Name and Role */}
      <h3 className="break-words text-center font-heading text-lg font-bold text-navy transition-colors group-hover:text-brand">
        {member.name}
      </h3>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
        <span className="inline-flex items-center rounded-full bg-brand/10 px-3 py-0.5 text-xs font-semibold text-brand">
          {member.role || 'Research Assistant'}
        </span>
        {member.batch && (
          <span className="inline-flex items-center rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-muted border border-navy/5">
            {member.batch}
          </span>
        )}
      </div>

      {/* Thesis / Research Topic */}
      {showThesis && member.thesis && (
        <div className="mt-4 flex flex-1 flex-col justify-start rounded-xl border border-navy/5 bg-paper/60 p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
            <BookOpen size={12} className="text-brand" />
            <span>Research Topic</span>
          </div>
          <p className="text-xs leading-relaxed text-ink/80">{member.thesis}</p>
        </div>
      )}

      {/* Links */}
      {hasLinks && (
        <div className="mt-5 flex items-center justify-center gap-2 border-t border-navy/10 pt-4">
          {member.scholar && (
            <a
              href={member.scholar}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s Google Scholar profile`}
              title="Google Scholar"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-paper px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-brand hover:bg-brand/10 hover:text-brand"
            >
              <GoogleScholarIcon size={14} />
              <span>Scholar</span>
            </a>
          )}
          {member.github && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s GitHub profile`}
              title="GitHub"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-paper px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
          )}
          {member.website && (
            <a
              href={member.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s Website`}
              title="Website"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-paper px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              <Globe size={13} />
              <span>Website</span>
              <ExternalLink size={10} />
            </a>
          )}
        </div>
      )}
    </article>
  )
}
