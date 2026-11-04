import { Github, Globe, GraduationCap, Briefcase } from 'lucide-react'
import GoogleScholarIcon from './GoogleScholarIcon'

function initials(name) {
  const parts = name
    .split(' ')
    .filter((part) => part && !['Dr.', 'Dr', 'Prof.', 'Prof'].includes(part))
  if (parts.length === 0) return 'AL'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function AlumniCard({ alumnus }) {
  const hasLinks = Boolean(alumnus.scholar || alumnus.website || alumnus.github)

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
      {/* Top Header: Initials + Batch Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-brand text-base font-heading font-bold text-white shadow-sm ring-2 ring-brand/10 transition-transform duration-300 group-hover:scale-105">
          {initials(alumnus.name)}
        </div>
        {alumnus.batch && (
          <span className="inline-flex items-center gap-1 rounded-full border border-ember/20 bg-ember/10 px-2.5 py-1 text-[11px] font-semibold text-ember">
            <GraduationCap size={13} className="shrink-0" />
            <span className="truncate">{alumnus.batch}</span>
          </span>
        )}
      </div>

      {/* Name */}
      <h3 className="mt-3 font-heading text-lg font-bold text-navy transition-colors group-hover:text-brand">
        {alumnus.name}
      </h3>

      {/* Current Designation */}
      <div className="mt-2 flex items-start gap-2">
        <Briefcase size={14} className="mt-0.5 shrink-0 text-brand" />
        <p className="text-xs font-semibold leading-snug text-ink/90">
          {alumnus.designation}
        </p>
      </div>

      {/* Higher Studies / Path / Thesis */}
      {(alumnus.education || alumnus.thesis) && (
        <div className="mt-3 flex-1 rounded-xl border border-navy/5 bg-paper/70 p-3 text-xs">
          {alumnus.education && (
            <p className="leading-relaxed text-ink/75">{alumnus.education}</p>
          )}
          {alumnus.thesis && (
            <p className={`leading-relaxed text-muted ${alumnus.education ? 'mt-1.5 border-t border-navy/5 pt-1.5' : ''}`}>
              <span className="font-semibold text-navy/70">Focus: </span>
              {alumnus.thesis}
            </p>
          )}
        </div>
      )}

      {/* Empty flex-1 spacer if no education/thesis to align footer */}
      {!alumnus.education && !alumnus.thesis && <div className="flex-1" />}

      {/* Links Row */}
      <div className="mt-4 flex items-center justify-between border-t border-navy/10 pt-3">
        <span className="text-[11px] font-medium text-muted">
          {hasLinks ? 'Profiles & Links' : 'Alumni Network'}
        </span>
        <div className="flex items-center gap-1.5">
          {alumnus.scholar ? (
            <a
              href={alumnus.scholar}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${alumnus.name}'s Google Scholar profile`}
              title="Google Scholar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 bg-paper text-navy/70 transition-all hover:border-brand hover:bg-brand hover:text-white hover:scale-105"
            >
              <GoogleScholarIcon size={14} />
            </a>
          ) : null}

          {alumnus.website ? (
            <a
              href={alumnus.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${alumnus.name}'s Webpage`}
              title="Personal / University Webpage"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 bg-paper text-navy/70 transition-all hover:border-brand hover:bg-brand hover:text-white hover:scale-105"
            >
              <Globe size={14} />
            </a>
          ) : null}

          {alumnus.github ? (
            <a
              href={alumnus.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${alumnus.name}'s GitHub profile`}
              title="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 bg-paper text-navy/70 transition-all hover:border-navy hover:bg-navy hover:text-white hover:scale-105"
            >
              <Github size={14} />
            </a>
          ) : null}

          {!hasLinks && (
            <span className="text-[11px] text-muted/70 italic">
              DIP Lab
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
