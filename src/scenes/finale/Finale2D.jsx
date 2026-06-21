import { useState } from 'react'
import CaptionCard from '../../components/overlay/CaptionCard'
import { profile } from '../../data/profile'

function LinkButton({ href, children, download }) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : '_blank'}
      rel="noreferrer"
      className="font-eyebrow text-[12.5px] tracking-[0.06em] uppercase px-4 py-2.5 rounded-full border border-line text-text hover:border-amber hover:text-amber transition-colors"
    >
      {children}
    </a>
  )
}

export default function Finale2D() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center px-6">
      <CaptionCard align="center" eyebrow="Settlement complete" title="Thank you for visiting my journey" accent="#f5a623">
        <p className="font-body text-[13.5px] text-mutedDim max-w-[440px] mt-1">
          Open to Senior .NET Developer / Backend Engineer roles in {profile.targetLocations.join(', ')}.
        </p>
        <div className="flex flex-wrap gap-2.5 justify-center mt-5">
          <LinkButton href={profile.resumePath} download="Saurabh_Nagaich_Resume.pdf">Download résumé</LinkButton>
          <LinkButton href={profile.linkedin}>LinkedIn</LinkButton>
          <LinkButton href={profile.github}>GitHub</LinkButton>
          <button
            type="button"
            onClick={copyEmail}
            className="font-eyebrow text-[12.5px] tracking-[0.06em] uppercase px-4 py-2.5 rounded-full border border-line text-text hover:border-amber hover:text-amber transition-colors"
          >
            {copied ? 'Copied ✓' : profile.email}
          </button>
        </div>
      </CaptionCard>
    </div>
  )
}
