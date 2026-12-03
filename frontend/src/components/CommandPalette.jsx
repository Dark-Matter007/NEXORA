
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import { useNavigate } from 'react-router-dom'

import {
  Search,
  ArrowUpRight,
  CornerDownLeft,
  X,
} from 'lucide-react'

import { searchHubs } from '../utils/hubConfig'
import useAppStore from '../stores/useAppStore'

function PaletteContent({ onClose }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const navigate = useNavigate()

  const results = searchHubs(query)

  const activeIndex = Math.min(
    selected,
    Math.max(0, results.length - 1)
  )

  useEffect(() => {
    const previousFocus = document.activeElement

    inputRef.current?.focus()

    return () => {
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    dialogRef.current
      ?.querySelector('[data-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, query])

  const selectHub = (hub) => {
    if (!hub) return

    navigate(hub.path)
    onClose()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()

      if (results.length) {
        setSelected(
          (activeIndex + 1) % results.length
        )
      }
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (results.length) {
        setSelected(
          (activeIndex - 1 + results.length)
          % results.length
        )
      }
    }

    if (
      event.key === 'Enter' &&
      event.target === inputRef.current
    ) {
      event.preventDefault()
      selectHub(results[activeIndex])
    }

    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll(
          'button:not([disabled]), input:not([disabled])'
        ) || []
      )

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault()
        last?.focus()
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault()
        first?.focus()
      }
    }
  }

  return (
    <div
      className="nexora-command-overlay"
      onClick={onClose}
    >
      <section
        ref={dialogRef}
        className="nexora-command-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search NEXORA hubs"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="nexora-command-search">
          <Search size={23} />

          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search hubs and features..."
            aria-label="Search hubs and features"
            onChange={(event) => {
              setQuery(event.target.value)
              setSelected(0)
            }}
          />

          <button
            type="button"
            className="nexora-icon-button"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={19} />
          </button>
        </div>

        <div className="nexora-command-results">
          <div className="nexora-command-heading">
            {query ? 'SEARCH RESULTS' : 'ALL HUBS'}

            <span>{results.length} results</span>
          </div>

          {results.length === 0 && (
            <div className="nexora-empty-state">
              <Search size={32} />

              <h4>No matching hubs</h4>

              <p>Try a different search term.</p>
            </div>
          )}

          {results.map((hub, index) => {
            const HubIcon = hub.icon

            return (
              <button
                key={hub.id}
                type="button"
                data-selected={activeIndex === index}
                className={[
                  'nexora-command-item',
                  activeIndex === index
                    ? 'selected'
                    : '',
                ].join(' ')}
                onMouseEnter={() => setSelected(index)}
                onClick={() => selectHub(hub)}
              >
                <span
                  className="nexora-command-hub-icon"
                  style={{ color: hub.color }}
                >
                  <HubIcon size={22} />
                </span>

                <span className="nexora-command-item-text">
                  <strong>{hub.name}</strong>
                  <small>{hub.description}</small>
                </span>

                <ArrowUpRight size={17} />
              </button>
            )
          })}
        </div>

        <footer className="nexora-command-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            Navigate
          </span>

          <span>
            <CornerDownLeft size={14} />
            Open
          </span>

          <span>
            <kbd>Esc</kbd>
            Close
          </span>
        </footer>
      </section>
    </div>
  )
}

export default function CommandPalette() {
  const open = useAppStore(
    (state) => state.commandPaletteOpen
  )

  const setOpen = useAppStore(
    (state) => state.setCommandPaletteOpen
  )

  if (!open) return null

  return (
    <PaletteContent
      onClose={() => setOpen(false)}
    />
  )
}
