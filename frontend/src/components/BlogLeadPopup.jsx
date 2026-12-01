import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPhoneAlt, FaArrowRight, FaTimes } from 'react-icons/fa'
import { Button } from './ui/button'

const SESSION_KEY = 'blogLeadPopupDismissed'
const DELAY_MS = 15000

function BlogLeadPopup() {
  const [render, setRender] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(SESSION_KEY) === 'true') return

    const timer = setTimeout(() => {
      setRender(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)))
    }, DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  const dismiss = () => {
    setShow(false)
    sessionStorage.setItem(SESSION_KEY, 'true')
    setTimeout(() => setRender(false), 300)
  }

  if (!render) return null

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 z-50 transition-all duration-300 ease-out sm:right-auto sm:max-w-sm ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="relative rounded-2xl border border-border bg-card p-5 shadow-2xl">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground"
        >
          <FaTimes className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-start gap-4">
          <img
            src="/assets/images/rick-headshot.png"
            alt="Rick Kenny, REALTOR"
            className="h-16 w-16 shrink-0 rounded-full object-cover object-top shadow-md"
          />
          <div className="pr-4">
            <p className="text-sm font-bold text-foreground">Thinking about a move?</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Hi, I&rsquo;m Rick. If this was helpful and you have questions about buying or selling
              in the Brazos Valley, I&rsquo;d love to help, no pressure.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <Button asChild size="sm" className="w-full" onClick={dismiss}>
            <Link to="/contact">
              Talk to Rick
              <FaArrowRight className="ml-2 h-3.5 w-3.5" />
            </Link>
          </Button>
          <a
            href="tel:2816081151"
            className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
          >
            <FaPhoneAlt className="h-3 w-3" />
            Call or text 281-608-1151
          </a>
        </div>
      </div>
    </div>
  )
}

export default BlogLeadPopup
