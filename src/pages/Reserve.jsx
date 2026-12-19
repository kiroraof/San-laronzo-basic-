import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Trash2,
  Users,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { restaurant } from '../data/restaurantConfig'
import { reservationTranslations } from '../data/reservationTranslations'
import {
  cancelReservation,
  createReservation,
  getReservationById,
  getRestaurantSettings,
  subscribeNewsletter,
  updateReservation,
} from '../lib/supabase'

const TIME_SLOTS = [
  '17:00',
  '17:15',
  '17:30',
  '17:45',
  '18:00',
  '18:15',
  '18:30',
  '18:45',
  '19:00',
  '19:15',
  '19:30',
  '19:45',
  '20:00',
  '20:15',
  '20:30',
  '20:45',
  '21:00',
  '21:15',
  '21:30',
]

function normalizeTimeValue(value) {
  const trimmed = String(value || '').trim().replace('.', ':')
  if (/^\d{4}$/.test(trimmed)) {
    const formatted = `${trimmed.slice(0, 2)}:${trimmed.slice(2, 4)}`
    if (/^([01]\d|2[0-3]):([0-5]\d)$/.test(formatted)) {
      return formatted
    }
  }
  const match = trimmed.match(/^(\d{1,2}):([0-5]\d)$/)
  if (match) {
    const hours = Number(match[1])
    if (hours >= 0 && hours <= 23) {
      return `${String(hours).padStart(2, '0')}:${match[2]}`
    }
  }
  return null
}

function formatIsoDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseIsoDate(iso) {
  const match = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return null
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
}

function getTodayIso() {
  return formatIsoDate(new Date())
}

function getDefaultDate() {
  const date = new Date()
  if (date.getDay() === 1) {
    date.setDate(date.getDate() + 1)
  }
  return formatIsoDate(date)
}

function isMondayIso(iso) {
  const parsed = parseIsoDate(iso)
  return parsed ? parsed.getDay() === 1 : false
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function isDateDisabledBySettings(dateStr, settings) {
  if (settings && settings.is_accepting_reservations === false) return true
  if (isMondayIso(dateStr)) return true

  if (
    settings?.closed_from &&
    settings?.closed_until &&
    dateStr >= settings.closed_from &&
    dateStr <= settings.closed_until
  ) {
    return true
  }

  if (
    settings &&
    TIME_SLOTS.every((slot) => isSlotDisabledBySettings(dateStr, slot, settings))
  ) {
    return true
  }

  return false
}

function isSlotDisabledBySettings(dateStr, slot, settings) {
  const slots = settings?.closed_time_slots ?? {}
  const defaultClosed = Array.isArray(slots.default) ? slots.default : []
  const dateClosed = Array.isArray(slots[dateStr]) ? slots[dateStr] : []
  return defaultClosed.includes(slot) || dateClosed.includes(slot)
}

function getNextOpenDate(startIso, settings) {
  const start = parseIsoDate(startIso) || new Date()
  for (let i = 0; i < 90; i += 1) {
    const candidate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const iso = formatIsoDate(candidate)
    if (!isDateDisabledBySettings(iso, settings)) {
      return iso
    }
  }
  return startIso
}

function formatDisplayDate(iso) {
  const match = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return iso || ''
  return `${match[3]} / ${match[2]} / ${match[1]}`
}

function getWeekdayLabels(lang) {
  const fmt = new Intl.DateTimeFormat(lang || 'nl', { weekday: 'short' })
  // 2026-12-12 is a Saturday (Sat -> Fri)
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2026, 11, 12 + i)))
}

function getMonthDays(monthDate) {
  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const leadingEmpty = (firstDay.getDay() + 1) % 7 // Saturday = 0 ... Friday = 6
  const totalDays = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < leadingEmpty; i += 1) cells.push(null)
  for (let day = 1; day <= totalDays; day += 1) {
    cells.push(new Date(year, month, day))
  }
  return cells
}

export default function Reserve() {
  const { lang } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const copy = reservationTranslations[lang] || reservationTranslations.nl
  const tableCopy = copy.types.table

  const reservationIdParam = searchParams.get('id')

  const [submitted, setSubmitted] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [cancelled, setCancelled] = useState(false)
  const [loadedLookupId, setLoadedLookupId] = useState(null)
  const [isCancelling, setIsCancelling] = useState(false)
  const [cancelError, setCancelError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false)
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const [restaurantSettings, setRestaurantSettings] = useState(null)
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = parseIsoDate(getDefaultDate()) || new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const timeFieldRef = useRef(null)
  const dateFieldRef = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (timeFieldRef.current && !timeFieldRef.current.contains(event.target)) {
        setTimeDropdownOpen(false)
      }
      if (dateFieldRef.current && !dateFieldRef.current.contains(event.target)) {
        setDatePickerOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
    }
  }, [])

  const isLoadingLookup = Boolean(
    reservationIdParam && loadedLookupId !== reservationIdParam && !errorMessage,
  )

  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    date: getDefaultDate(),
    time: '18:30',
    guests: '2',
    notes: '',
    newsletter: false,
  }))

  useEffect(() => {
    let active = true
    getRestaurantSettings().then((settings) => {
      if (!active || !settings) return
      setRestaurantSettings(settings)
      if (!reservationIdParam) {
        setForm((prev) => {
          const nextDate = isDateDisabledBySettings(prev.date, settings)
            ? getNextOpenDate(prev.date, settings)
            : prev.date
          const nextTime = isSlotDisabledBySettings(nextDate, prev.time, settings)
            ? TIME_SLOTS.find((s) => !isSlotDisabledBySettings(nextDate, s, settings)) || prev.time
            : prev.time
          if (nextDate === prev.date && nextTime === prev.time) return prev
          return { ...prev, date: nextDate, time: nextTime }
        })
      }
    })
    return () => {
      active = false
    }
  }, [reservationIdParam])

  useEffect(() => {
    if (!datePickerOpen && !timeDropdownOpen) return
    getRestaurantSettings().then((settings) => {
      if (settings) setRestaurantSettings(settings)
    })
  }, [datePickerOpen, timeDropdownOpen])

  useEffect(() => {
    document.title = copy.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', copy.metaDescription)
  }, [copy.docTitle, copy.metaDescription])

  useEffect(() => {
    if (!reservationIdParam) return undefined

    let active = true

    getReservationById(reservationIdParam)
      .then((record) => {
        if (!active) return
        if (!record) {
          setErrorMessage(copy.success.notFoundError)
          return
        }

        const formattedTime = record.reservation_time
          ? String(record.reservation_time).slice(0, 5)
          : '18:30'

        const loadedData = {
          name: record.customer_name || '',
          email: record.email || '',
          phone: record.phone || '',
          date: record.reservation_date || getDefaultDate(),
          time: formattedTime,
          guests: String(record.guests || 2),
          notes: record.special_requests || '',
          newsletter: false,
        }

        setForm(loadedData)
        if (record.status === 'cancelled') {
          setCancelled(true)
          setSubmitted(null)
        } else {
          setCancelled(false)
          setSubmitted({
            referenceId: record.id,
            ...loadedData,
            guests: Number(record.guests || 2),
          })
        }
      })
      .catch(() => {
        if (active) setErrorMessage(copy.success.notFoundError)
      })
      .finally(() => {
        if (active) setLoadedLookupId(reservationIdParam)
      })

    return () => {
      active = false
    }
  }, [reservationIdParam, copy.success.notFoundError])

  const guestsCount = Number(form.guests)
  const isLargeGroup = Number.isFinite(guestsCount) && guestsCount > 8

  const updateField = (field) => (e) => {
    if (errorMessage) setErrorMessage('')
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const stepGuests = (delta) => {
    if (errorMessage) setErrorMessage('')
    setForm((prev) => {
      const current = Number(prev.guests) || 1
      const next = Math.min(30, Math.max(1, current + delta))
      return { ...prev, guests: String(next) }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting || isLargeGroup) return

    const customerName = form.name.trim()
    const phone = form.phone.trim()
    const email = form.email.trim()

    const normalizedTime = normalizeTimeValue(form.time)
    if (!customerName || !phone || !email || !form.date || !normalizedTime) {
      setErrorMessage(copy.validation.requiredFields)
      return
    }

    if (!EMAIL_REGEX.test(email)) {
      setErrorMessage(copy.validation.invalidEmail)
      return
    }

    if (isDateDisabledBySettings(form.date, restaurantSettings)) {
      setErrorMessage(copy.sidebar.closedValue)
      return
    }

    if (isSlotDisabledBySettings(form.date, normalizedTime, restaurantSettings)) {
      setErrorMessage(copy.validation.closedSlot)
      return
    }

    if (!Number.isInteger(guestsCount) || guestsCount < 1) {
      setErrorMessage(copy.validation.invalidGuests)
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const payload = {
        customerName,
        phone,
        email,
        guests: guestsCount,
        reservationDate: form.date,
        reservationTime: normalizedTime,
        specialRequests: form.notes.trim() || null,
      }

      const referenceId = editingId
        ? await updateReservation(editingId, payload)
        : await createReservation(payload)

      if (form.newsletter) {
        await subscribeNewsletter({
          email,
          customerName,
          phone,
        }).catch(() => {
          // Do not block reservation confirmation if newsletter subscription fails
        })
      }

      setSubmitted({
        referenceId,
        ...form,
        time: normalizedTime,
        name: customerName,
        phone,
        email,
        guests: guestsCount,
      })
      setEditingId(null)
      setCancelled(false)
      setCancelError('')
    } catch (err) {
      const details = err instanceof Error && err.message ? ` (${err.message})` : ''
      setErrorMessage(`${copy.validation.submitError}${details}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancelReservation = async () => {
    if (!submitted || isCancelling) return
    setIsCancelling(true)
    setCancelError('')

    try {
      await cancelReservation(submitted.referenceId, submitted.phone)
      setSubmitted(null)
      setCancelled(true)
      setForm({
        name: '',
        email: '',
        phone: '',
        date: getDefaultDate(),
        time: '18:30',
        guests: '2',
        notes: '',
      })
    } catch (err) {
      const details = err instanceof Error && err.message ? ` (${err.message})` : ''
      setCancelError(`${copy.success.cancelError}${details}`)
    } finally {
      setIsCancelling(false)
    }
  }

  const cancelWhatsappHref = submitted
    ? `${restaurant.whatsappHref}?text=${encodeURIComponent(
        `Cancel reservation\nRef: ${submitted.referenceId}\nName: ${submitted.name}\nDate: ${submitted.date} ${submitted.time}\nGuests: ${submitted.guests}`,
      )}`
    : restaurant.whatsappHref

  return (
    <main className="reserve-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">{copy.bannerEyebrow}</p>
          <h1 className="banner-title">{tableCopy.heading}</h1>
          <p className="banner-lead">{tableCopy.desc}</p>
        </div>
      </header>

      <section className="reserve-section">
        <div className="container">
          <div className="reserve-layout">
            <motion.div
              key={cancelled ? 'cancelled' : submitted ? 'done' : 'form'}
              className="reserve-form-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {isLoadingLookup ? (
                <div className="reserve-success" style={{ paddingBlock: 36, textAlign: 'center' }}>
                  <Loader2
                    size={28}
                    strokeWidth={1.8}
                    className="spin-icon"
                    style={{ marginInline: 'auto', marginBottom: 12 }}
                  />
                  <p className="reserve-form-desc">{copy.success.loadingReservation}</p>
                </div>
              ) : cancelled ? (
                <div className="reserve-success">
                  <div className="reserve-success-icon">
                    <CheckCircle2 size={28} strokeWidth={1.75} />
                  </div>
                  <h2 className="reserve-form-title">{copy.success.cancelledTitle}</h2>
                  <p className="reserve-form-desc">{copy.success.cancelledDesc}</p>
                  <div className="reserve-success-actions" style={{ marginTop: 24 }}>
                    <button
                      type="button"
                      className="btn-gold"
                      onClick={() => {
                        setCancelled(false)
                        if (reservationIdParam) setSearchParams({})
                      }}
                    >
                      {copy.success.newRequestBtn}
                    </button>
                  </div>
                </div>
              ) : submitted ? (
                <div className="reserve-success">
                  <div className="reserve-success-icon">
                    <CheckCircle2 size={28} strokeWidth={1.75} />
                  </div>
                  <h2 className="reserve-form-title">{copy.success.titleTable}</h2>
                  <p className="reserve-form-desc">{copy.success.subtitle}</p>

                  {submitted.referenceId && (
                    <div className="reserve-ref-box">
                      <span>{copy.success.referenceLabel}</span>
                      <code>{submitted.referenceId}</code>
                    </div>
                  )}

                  {cancelError && (
                    <div className="reserve-error-alert" role="alert" style={{ marginTop: 16 }}>
                      <AlertCircle size={17} strokeWidth={1.8} />
                      <div>
                        <span>{cancelError}</span>
                        <div className="reserve-success-actions" style={{ marginTop: 10 }}>
                          <a
                            className="btn-gold"
                            href={cancelWhatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle size={15} strokeWidth={1.8} />
                            {copy.success.cancelWhatsappBtn}
                          </a>
                          <a className="btn-dark" href={restaurant.phoneHref}>
                            <Phone size={15} strokeWidth={1.75} />
                            {copy.success.callNowBtn}
                          </a>
                          <a className="btn-dark" href={restaurant.whatsappTelHref}>
                            <Phone size={15} strokeWidth={1.75} />
                            {restaurant.whatsappPhone}
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <dl className="reserve-summary">
                    <div>
                      <dt>{copy.success.summaryLabels.name}</dt>
                      <dd>{submitted.name}</dd>
                    </div>
                    <div>
                      <dt>{copy.success.summaryLabels.contact}</dt>
                      <dd>
                        {submitted.phone}
                        {submitted.email ? ` · ${submitted.email}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt>{copy.success.summaryLabels.dateTime}</dt>
                      <dd>
                        {submitted.date} · {submitted.time}
                      </dd>
                    </div>
                    <div>
                      <dt>{copy.success.summaryLabels.guests}</dt>
                      <dd>{submitted.guests}</dd>
                    </div>
                    {submitted.notes && (
                      <div>
                        <dt>{copy.success.summaryLabels.notes}</dt>
                        <dd>{submitted.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="reserve-success-actions">
                    <button
                      type="button"
                      className="btn-gold"
                      disabled={isCancelling}
                      onClick={() => {
                        setCancelError('')
                        setEditingId(submitted.referenceId || null)
                        setSubmitted(null)
                      }}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                      {copy.success.editBtn}
                    </button>
                    <button
                      type="button"
                      className="btn-gold-outline"
                      disabled={isCancelling}
                      onClick={handleCancelReservation}
                    >
                      {isCancelling ? (
                        <>
                          <Loader2 size={15} strokeWidth={1.9} className="spin-icon" />
                          {copy.success.cancellingBtn}
                        </>
                      ) : (
                        <>
                          <Trash2 size={15} strokeWidth={1.75} />
                          {copy.success.cancelBtn}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn-dark"
                      disabled={isCancelling}
                      onClick={() => {
                        setCancelError('')
                        setEditingId(null)
                        setSubmitted(null)
                        if (reservationIdParam) setSearchParams({})
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          date: getDefaultDate(),
                          time: '18:30',
                          guests: '2',
                          notes: '',
                          newsletter: false,
                        })
                      }}
                    >
                      {copy.success.newRequestBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form className="reserve-form" onSubmit={handleSubmit}>
                  <div className="reserve-form-head">
                    <span className="dish-card-eyebrow">{tableCopy.badge}</span>
                    <h2 className="reserve-form-title">{tableCopy.heading}</h2>
                    <p className="reserve-form-desc">{tableCopy.desc}</p>
                  </div>

                  {errorMessage && (
                    <div className="reserve-error-alert" role="alert">
                      <AlertCircle size={17} strokeWidth={1.8} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="reserve-fields-grid">
                    <label className="reserve-field">
                      <span>{copy.fields.name} *</span>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={updateField('name')}
                        placeholder={copy.fields.namePlaceholder}
                      />
                    </label>

                    <label className="reserve-field">
                      <span>{copy.fields.phone} *</span>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={updateField('phone')}
                        placeholder={copy.fields.phonePlaceholder}
                      />
                    </label>

                    <label className="reserve-field reserve-field-full">
                      <span>{copy.fields.email} *</span>
                      <input
                        type="email"
                        required
                        pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
                        value={form.email}
                        onChange={updateField('email')}
                        placeholder={copy.fields.emailPlaceholder}
                      />
                    </label>

                    <div className="reserve-field" ref={dateFieldRef}>
                      <span className="reserve-field-label">
                        <Calendar size={13} strokeWidth={1.8} /> {copy.fields.date} *
                      </span>
                      <div className="reserve-date-combobox">
                        <button
                          type="button"
                          className="reserve-date-trigger"
                          onClick={() => {
                            const selected = parseIsoDate(form.date) || new Date()
                            setCalendarMonth(new Date(selected.getFullYear(), selected.getMonth(), 1))
                            setDatePickerOpen((prev) => !prev)
                            setTimeDropdownOpen(false)
                          }}
                          aria-expanded={datePickerOpen}
                          aria-haspopup="dialog"
                        >
                          <span>{formatDisplayDate(form.date)}</span>
                          <Calendar size={15} strokeWidth={1.8} />
                        </button>

                        {datePickerOpen && (() => {
                          const todayIso = getTodayIso()
                          const todayDate = new Date()
                          const minMonth = new Date(todayDate.getFullYear(), todayDate.getMonth(), 1)
                          const canGoPrev =
                            calendarMonth.getFullYear() > minMonth.getFullYear() ||
                            (calendarMonth.getFullYear() === minMonth.getFullYear() &&
                              calendarMonth.getMonth() > minMonth.getMonth())
                          const monthLabel = new Intl.DateTimeFormat(lang || 'nl', {
                            month: 'long',
                            year: 'numeric',
                          }).format(calendarMonth)
                          const weekdays = getWeekdayLabels(lang)
                          const cells = getMonthDays(calendarMonth)

                          return (
                            <div className="reserve-calendar-dropdown" role="dialog" aria-label={copy.fields.date}>
                              <div className="reserve-calendar-head">
                                <button
                                  type="button"
                                  className="reserve-calendar-nav"
                                  disabled={!canGoPrev}
                                  onClick={() =>
                                    setCalendarMonth(
                                      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
                                    )
                                  }
                                  aria-label="Previous month"
                                >
                                  <ChevronLeft size={16} strokeWidth={2} />
                                </button>
                                <strong className="reserve-calendar-month">{monthLabel}</strong>
                                <button
                                  type="button"
                                  className="reserve-calendar-nav"
                                  onClick={() =>
                                    setCalendarMonth(
                                      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
                                    )
                                  }
                                  aria-label="Next month"
                                >
                                  <ChevronRight size={16} strokeWidth={2} />
                                </button>
                              </div>

                              <div className="reserve-calendar-weekdays">
                                {weekdays.map((wd, idx) => (
                                  <span key={wd} className={idx === 2 ? 'is-closed-day' : undefined}>
                                    {wd}
                                  </span>
                                ))}
                              </div>

                              <div className="reserve-calendar-grid">
                                {cells.map((cellDate, idx) => {
                                  if (!cellDate) {
                                    return <span key={`empty-${idx}`} className="reserve-calendar-empty" />
                                  }
                                  const cellIso = formatIsoDate(cellDate)
                                  const isClosedDay = isDateDisabledBySettings(cellIso, restaurantSettings)
                                  const isPast = cellIso < todayIso
                                  const isDisabled = isClosedDay || isPast
                                  const isSelected = cellIso === form.date

                                  return (
                                    <button
                                      key={cellIso}
                                      type="button"
                                      disabled={isDisabled}
                                      className={`reserve-calendar-day${isSelected ? ' is-selected' : ''}${isClosedDay ? ' is-monday' : ''}`}
                                      title={isClosedDay ? copy.sidebar.closedValue : undefined}
                                      onClick={() => {
                                        setForm((prev) => {
                                          const nextTime = isSlotDisabledBySettings(
                                            cellIso,
                                            prev.time,
                                            restaurantSettings,
                                          )
                                            ? TIME_SLOTS.find(
                                                (s) =>
                                                  !isSlotDisabledBySettings(
                                                    cellIso,
                                                    s,
                                                    restaurantSettings,
                                                  ),
                                              ) || prev.time
                                            : prev.time
                                          return { ...prev, date: cellIso, time: nextTime }
                                        })
                                        setDatePickerOpen(false)
                                      }}
                                    >
                                      {cellDate.getDate()}
                                    </button>
                                  )
                                })}
                              </div>

                              <p className="reserve-calendar-note">{copy.sidebar.closedValue}</p>
                            </div>
                          )
                        })()}
                      </div>
                    </div>

                    <div className="reserve-field" ref={timeFieldRef}>
                      <span className="reserve-field-label">
                        <Clock size={13} strokeWidth={1.8} /> {copy.fields.time} *
                      </span>
                      <div className="reserve-time-combobox">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="18:30"
                          value={form.time}
                          onChange={updateField('time')}
                          onFocus={() => setTimeDropdownOpen(true)}
                          onBlur={() => {
                            const normalized = normalizeTimeValue(form.time)
                            if (normalized && normalized !== form.time) {
                              setForm((prev) => ({ ...prev, time: normalized }))
                            }
                          }}
                          required
                          aria-label={copy.fields.time}
                          aria-expanded={timeDropdownOpen}
                          aria-haspopup="listbox"
                        />
                        <button
                          type="button"
                          className="reserve-time-toggle"
                          onClick={() => setTimeDropdownOpen((prev) => !prev)}
                          aria-label="Toggle time options"
                        >
                          <ChevronDown size={16} strokeWidth={2} />
                        </button>
                        {timeDropdownOpen && (
                          <ul className="reserve-time-dropdown" role="listbox">
                            {TIME_SLOTS.map((slot) => {
                              const slotDisabled = isSlotDisabledBySettings(
                                form.date,
                                slot,
                                restaurantSettings,
                              )
                              return (
                                <li key={slot}>
                                  <button
                                    type="button"
                                    role="option"
                                    disabled={slotDisabled}
                                    aria-selected={form.time === slot}
                                    className={`reserve-time-option${form.time === slot ? ' is-selected' : ''}${slotDisabled ? ' is-disabled' : ''}`}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => {
                                      if (slotDisabled) return
                                      setForm((prev) => ({ ...prev, time: slot }))
                                      setTimeDropdownOpen(false)
                                    }}
                                  >
                                    {slot}
                                  </button>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="reserve-field reserve-field-full">
                      <span className="reserve-field-label">
                        <Users size={13} strokeWidth={1.8} /> {copy.fields.guests} *
                      </span>
                      <div className="reserve-stepper">
                        <input
                          type="number"
                          min={1}
                          max={30}
                          required
                          value={form.guests}
                          onChange={updateField('guests')}
                          aria-label={copy.fields.guests}
                        />
                        <div className="reserve-stepper-arrows">
                          <button
                            type="button"
                            className="reserve-stepper-btn"
                            onClick={() => stepGuests(1)}
                            aria-label="Increase guests"
                          >
                            <ChevronUp size={15} strokeWidth={2} />
                          </button>
                          <button
                            type="button"
                            className="reserve-stepper-btn"
                            onClick={() => stepGuests(-1)}
                            aria-label="Decrease guests"
                          >
                            <ChevronDown size={15} strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {isLargeGroup && (
                      <div className="reserve-large-group-box reserve-field-full" role="status">
                        <div className="reserve-large-group-copy">
                          <strong>{copy.largeGroup.title}</strong>
                          <p>{copy.largeGroup.message}</p>
                        </div>
                        <div className="reserve-large-group-actions">
                          <a
                            className="btn-gold"
                            href={restaurant.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle size={15} strokeWidth={1.8} />
                            {copy.largeGroup.whatsappBtn}
                          </a>
                          <a className="btn-dark" href={restaurant.whatsappTelHref}>
                            <Phone size={15} strokeWidth={1.75} />
                            {copy.largeGroup.callBtn}
                          </a>
                        </div>
                      </div>
                    )}

                    <label className="reserve-field reserve-field-full">
                      <span>{copy.fields.notes}</span>
                      <textarea
                        rows={4}
                        value={form.notes}
                        onChange={updateField('notes')}
                        placeholder={copy.fields.notesTablePlaceholder}
                      />
                    </label>

                    <label className="reserve-checkbox-field reserve-field-full">
                      <input
                        type="checkbox"
                        checked={form.newsletter}
                        onChange={(e) => {
                          if (errorMessage) setErrorMessage('')
                          const checked = e.target.checked
                          setForm((prev) => ({ ...prev, newsletter: checked }))
                        }}
                      />
                      <span>{copy.fields.newsletter}</span>
                    </label>
                  </div>

                  <div className="reserve-form-footer">
                    <p className="reserve-hours-note">{tableCopy.hoursNote}</p>
                    <button
                      type="submit"
                      className="btn-gold"
                      disabled={isSubmitting || isLargeGroup}
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={15} strokeWidth={1.9} className="spin-icon" />
                          {tableCopy.submittingBtn}
                        </>
                      ) : (
                        <>
                          {tableCopy.submitBtn} <ArrowUpRight size={15} strokeWidth={1.75} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>

            <aside className="reserve-sidebar">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <Clock size={20} strokeWidth={1.75} />
                </div>
                <p className="section-eyebrow">{copy.sidebar.eyebrow}</p>
                <h3>{copy.sidebar.title}</h3>

                <div className="reserve-sidebar-block">
                  <strong>{copy.sidebar.hoursLabel}</strong>
                  <p>{copy.sidebar.hoursValue}</p>
                  <p>{copy.sidebar.closedValue}</p>
                </div>

                <div className="reserve-sidebar-block">
                  <strong>{copy.sidebar.phoneLabel}</strong>
                  <p>
                    <a href={restaurant.phoneHref} className="inline-gold-link">
                      <Phone size={14} /> 023 524 9255
                    </a>
                  </p>
                  <p>
                    <a href={restaurant.whatsappTelHref} className="inline-gold-link">
                      <Phone size={14} /> {restaurant.whatsappPhone}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={restaurant.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-gold-link"
                    >
                      <MessageCircle size={14} /> WhatsApp
                    </a>
                  </p>
                  <p>
                    <a href={restaurant.emailHref} className="inline-gold-link">
                      <Mail size={14} /> {restaurant.email}
                    </a>
                  </p>
                </div>

                <div className="reserve-sidebar-block">
                  <strong>{copy.sidebar.addressLabel}</strong>
                  <p>Leidsevaart 338 Zwart, 2014 HK Haarlem</p>
                  <a
                    className="inline-gold-link"
                    href={restaurant.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin size={14} /> Google Maps <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
