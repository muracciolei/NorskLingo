import { useMemo } from 'react'
import { Flame, Trophy, Zap } from 'lucide-react'
import { useStore } from '../store'
import { buildLeague, leagueIcon, leagueName } from '../lib/league'
import { weekDayIndex, weekStartKey } from '../lib/dates'
import { Puffin } from './Puffin'

export function LeaderboardScreen() {
  const { state } = useStore()
  const weekStart = weekStartKey()
  const dayIndex = weekDayIndex()
  const league = useMemo(
    () => buildLeague(state.weekly.xp, state.name || 'Vos', weekStart, dayIndex),
    [state.weekly.xp, state.name, weekStart, dayIndex],
  )
  const userRank = league.findIndex((user) => user.isUser) + 1
  const inPromotion = userRank <= 5
  const daysLeft = 7 - dayIndex
  const tier = leagueName(state.xp)

  return (
    <div className="league-screen">
      <div className="screen-heading">
        <span className="eyebrow">Competencia semanal</span>
        <h1>Ranking</h1>
        <p>Sumá XP para escalar. Los cinco primeros ascienden de liga el lunes.</p>
      </div>

      <section className="league-hero">
        <div className="league-hero-top">
          <span className="league-icon">{leagueIcon(state.xp)}</span>
          <div>
            <span className="league-label">Tu liga</span>
            <h2>{tier}</h2>
          </div>
          <div className="league-days">
            <Flame size={16} />
            <span>{daysLeft === 1 ? '1 día' : `${daysLeft} días`}</span>
          </div>
        </div>
        <div className="league-rank-row">
          <div>
            <span className="eyebrow">Tu posición</span>
            <strong>#{userRank}</strong>
          </div>
          <div>
            <span className="eyebrow">XP esta semana</span>
            <strong>{state.weekly.xp}</strong>
          </div>
          <Puffin mood={inPromotion ? 'cheer' : 'think'} size={78} />
        </div>
        <div className={`league-status ${inPromotion ? 'is-up' : ''}`}>
          <Trophy size={17} />
          {inPromotion
            ? '¡Estás en zona de ascenso! Mantené el ritmo.'
            : 'Todavía estás abajo del top 5. Un par de lecciones más y entrás.'}
        </div>
      </section>

      <div className="league-list">
        <div className="league-list-head">
          <span>Esta semana</span>
          <span>XP</span>
        </div>
        {league.map((user, index) => {
          const rank = index + 1
          return (
            <div key={user.id}>
              <div className={`league-row ${user.isUser ? 'is-user' : ''} ${rank <= 3 ? 'is-podium' : ''}`}>
                <span className={`league-rank rank-${rank}`}>
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank}
                </span>
                <span className="league-avatar" style={{ background: user.color }}>
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="league-name">
                  {user.name}
                  {user.isUser && <span className="you-badge">Vos</span>}
                </span>
                <span className="league-xp">
                  <Zap size={15} fill="currentColor" /> {user.xp}
                </span>
              </div>
              {rank === 5 && league.length > 5 && (
                <div className="promotion-line">
                  <span />
                  Zona de ascenso
                  <span />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p className="league-note">
        El ranking se reinicia cada lunes. La liga se calcula con tu XP total: cuanto más aprendés,
        más alta la liga.
      </p>
    </div>
  )
}
