import {
  ArrowRight, ChevronDown, ChevronRight, CircleHelp, Phone, X,
  Utensils, Baby, DoorOpen, WashingMachine, Stethoscope, Footprints,
  Soup, CarFront, Milk, GraduationCap, Video, Package, Wifi
} from 'lucide-react'
import type { ReactNode } from 'react'

import { groups, type GuideContent } from '@/lib/cms/guide'
import s from './Guide.module.css'

const icons: Record<string, typeof Baby> = {
  meals: Utensils,
  together: Baby,
  stay: DoorOpen,
  laundry: WashingMachine,
  partner: Soup,
  outings: Footprints,
  rounds: Stethoscope,
  milk: Milk,
  program: GraduationCap,
  camera: Video,
  parking: CarFront,
  parcels: Package,
  internet: Wifi,
}

function MorningWindow(): React.JSX.Element {
  return (
    <svg className={s.window} aria-hidden viewBox="0 0 200 190" fill="none">
      <defs>
        <linearGradient id="light" x2="0" y2="1">
          <stop stopColor="#f6e4c5" /><stop offset="1" stopColor="#fffcf2" />
        </linearGradient>
        <linearGradient id="clay">
          <stop stopColor="#fffdf5" /><stop offset=".6" stopColor="#ecdec9" />
          <stop offset="1" stopColor="#ccb497" />
        </linearGradient>
        <clipPath id="arch"><path d="M53 158V80a62 62 0 0 1 124 0v78Z" /></clipPath>
      </defs>
      <path d="M46 158V80a69 69 0 0 1 138 0v78" stroke="#b69c7c" strokeOpacity=".65" />
      <g clipPath="url(#arch)">
        <path fill="url(#light)" d="M53 18h124v140H53z" />
        <circle cx="92" cy="70" r="24" fill="#fffdf3" />
        <path d="M53 99Q76 90 110 103T180 97V160H53" fill="#e9d7bb" />
        <path d="M53 114C98 137 127 81 180 89V160H53" fill="#d4bfa4" />
        <path d="M53 130Q83 112 116 128T180 130V158H53" fill="#bda58a" />
        <path d="M115 18V158M53 89H177" stroke="#fff9ee" strokeWidth="3" />
      </g>
      <path d="M25 159H200" stroke="#ac9275" />
      <ellipse cx="115" cy="165" rx="77" ry="5" fill="#967858" opacity=".2" />
      <g stroke="#806c50" strokeWidth="1.35" strokeLinecap="round">
        <path d="M139 129Q134 89 165 50M140 123Q140 100 117 82M142 105Q149 95 174 89" />
        <g fill="#aa987c" stroke="none">
          <path d="M157 62Q160 43 177 39Q175 55 157 62M150 72Q137 65 145 47Q156 57 150 72M146 81Q155 63 177 65Q169 77 146 81M140 99Q127 86 132 71Q145 82 140 99M131 98Q107 96 104 77Q122 79 131 98M154 97Q165 80 187 85Q175 98 154 97M144 104Q161 98 174 109Q153 115 144 104" />
        </g>
      </g>
      <g fill="url(#clay)" stroke="#aa9273">
        <path d="M129 116H149C145 130 160 131 160 146Q160 159 150 164H127Q116 159 116 146C116 131 132 130 129 116Z" />
        <path d="M90 143C115 132 111 157 89 154" fill="none" strokeWidth="3" />
        <path d="M50 140H96Q96 165 75 165Q50 165 50 140Z" />
        <ellipse cx="73" cy="140" rx="23" ry="4" fill="#fcf8ec" />
        <ellipse cx="73" cy="141" rx="19" ry="2.4" fill="#bb9670" stroke="none" />
        <path d="M69 131C62 124 76 122 69 114M79 130C73 125 85 123 79 117" fill="none" stroke="#fff8ed" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Sheet({ id, title, children, preview }: {
  preview?: boolean
  id: string
  title: string
  children: ReactNode
}): React.JSX.Element {
  const body = (
    <div>
      <header>
        <h2 id={preview ? undefined : id + '-title'}>{title}</h2>
        {!preview && <a href="#guide" aria-label="닫기"><X aria-hidden /></a>}
      </header>
      {children}
      {!preview && <a className={s.done} href="#guide">닫기</a>}
    </div>
  )
  return preview ? <div className={s.sheet}>{body}</div> : (
    <dialog id={id} className={s.sheet} aria-labelledby={id + '-title'}>{body}</dialog>
  )
}

function Timetable({ schedule }: Pick<GuideContent, 'schedule'>): React.JSX.Element {
  return (
    <dl className={s.times}>
      {schedule.map(([label, ...times]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{times.map((time, i) => <span key={i}>{time}</span>)}</dd>
        </div>
      ))}
    </dl>
  )
}

export function GuideHome({ guide, onSelect, selected }: {
  guide: GuideContent
  onSelect?: (id: string) => void
  selected?: string
}): React.JSX.Element {
  const [first, second] = guide.extensions
  const nursery = first[0] === '신생아실 Ⅰ' && second[0] === '신생아실 Ⅱ'
    ? `신생아실 ${first[2]} · ${second[2]}`
    : `${first[0]} ${first[2]} · ${second[0]} ${second[2]}`

  function link(id: string) {
    return {
      href: '#' + id,
      'aria-haspopup': onSelect ? undefined : 'dialog' as const,
      'aria-current': selected === id ? true : undefined,
      onClick: onSelect && ((event: React.MouseEvent) => {
        event.preventDefault()
        onSelect(id)
      }),
    }
  }

  return (
    <>
      <header className={s.heading}>
        <span lang="en">THE HELIA</span>
        {onSelect ? <h2>{guide.heading}</h2> : <h1>{guide.heading}</h1>}
      </header>
      <nav className={s.quick} aria-label="바로가기">
        <a {...link('schedule')} className={s.hero}>
          <MorningWindow />
          <strong>{guide.scheduleTitle}</strong>
          <span>{guide.schedule.map(row => row[0]).join(' · ')}</span>
          <span className={s.pill}>시간표 보기 <ArrowRight aria-hidden size={18} /></span>
        </a>
        <a {...link('phone')} className={s.phone}>
          <Phone aria-hidden size={23} />
          <span>{guide.phoneTitle}</span>
          <small>{nursery}</small>
          <ChevronRight aria-hidden size={20} />
        </a>
      </nav>

      <section className={s.topics} aria-label="주제별 안내">
        <fieldset>
          <legend className="sr-only">안내 분류</legend>
          {groups.map((group, index) => (
            <label key={group}>
              <input type="radio" name="category" value={group} defaultChecked={!index} />
              {group}
            </label>
          ))}
        </fieldset>
        {groups.map(group => (
          <nav key={group} aria-label={group} data-group={group}>
            {guide.topics.filter(topic => topic.group === group).map(({ id, title }) => {
              const Icon = icons[id]
              return (
                <a key={id} {...link(id)}>
                  <Icon aria-hidden size={30} strokeWidth={1.55} />
                  <span>{title}</span>
                  <ChevronRight aria-hidden size={19} />
                </a>
              )
            })}
          </nav>
        ))}
      </section>
    </>
  )
}

export function GuideSheet({ guide, id, preview }: {
  guide: GuideContent
  id: string
  preview?: boolean
}): React.JSX.Element {
  if (id === 'schedule') return (
    <Sheet id={id} title={guide.scheduleTitle} preview={preview}>
      <Timetable schedule={guide.schedule} />
      <p>{guide.scheduleNote}</p>
    </Sheet>
  )
  if (id === 'phone') return (
    <Sheet id={id} title={guide.phoneTitle} preview={preview}>
      <p>{guide.phoneNote}</p>
      <dl className={s.numbers}>
        {guide.extensions.map(([room, hours, number], i) => (
          <div key={i}>
            <dt>{room}<small>{hours}</small></dt>
            <dd>{number}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  )
  const { title, hint, notice, lines, more } = guide.topics.find(topic => topic.id === id)!
  return (
    <Sheet id={id} title={title} preview={preview}>
      <p className={s.hint}>{hint}</p>
      {notice?.status === '운영 확인 완료' ? (
        <aside>
          <strong>{notice.title}</strong>
          <p>{notice.resolution}</p>
        </aside>
      ) : notice && (
        <aside>
          <strong><CircleHelp aria-hidden size={19} />확인 필요 · {notice.title}</strong>
          <p>{notice.text.replaceAll('{office}', guide.extensions[2][2])}</p>
          <details open={preview || undefined}>
            <summary>안내 기준 비교<ChevronDown aria-hidden size={18} /></summary>
            <p><b>이용 안내문</b>{notice.guide}</p>
            <p><b>{notice.source}</b>{notice.terms}</p>
          </details>
        </aside>
      )}
      <ul>{lines.map((line, i) => <li key={i}>{line}</li>)}</ul>
      {more?.map((section, index) => (
        <details open={preview || undefined} className={s.more} key={index}>
          <summary>{section.title}<ChevronDown aria-hidden size={20} /></summary>
          <ul>{section.lines.map((line, i) => <li key={i}>{line}</li>)}</ul>
        </details>
      ))}
    </Sheet>
  )
}
