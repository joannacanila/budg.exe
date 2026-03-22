import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'budg_exe_v3'

const defaultState = {
  name: '',
  cls: 'Saver',
  budget: 300,
  savingsGoal: 50,
  expenses: [],
  history: [],
  xp: 0,
  level: 1,
  selectedCat: 'Food',
  achievements: {},
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...defaultState, ...JSON.parse(raw) }
  } catch (e) {}
  return defaultState
}

function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)) } catch (e) {}
}

export function useStore() {
  const [S, setS] = useState(loadState)

  const update = useCallback((fn) => {
    setS(prev => {
      const next = fn(prev)
      saveState(next)
      return next
    })
  }, [])

  const getSpent = (s = S) => s.expenses.reduce((a, e) => a + e.amt, 0)
  const getSaved = (s = S) => Math.max(0, s.budget - getSpent(s))

  const addExpense = useCallback(({ name, amt, cat }) => {
    const exp = {
      id: Date.now(),
      name,
      amt,
      cat,
      time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
    }
    update(prev => {
      const xpGain = Math.floor(amt / 10) + 5
      const newXp = prev.xp + xpGain
      const newLevel = Math.floor(newXp / 100) + 1
      return {
        ...prev,
        expenses: [...prev.expenses, exp],
        xp: newXp,
        level: newLevel,
      }
    })
    return exp
  }, [update])

  const deleteExpense = useCallback((id) => {
    update(prev => ({ ...prev, expenses: prev.expenses.filter(e => e.id !== id) }))
  }, [update])

  const newDay = useCallback(() => {
    update(prev => {
      const date = new Date().toLocaleDateString('en', { month: 'short', day: 'numeric' })
      const dayEntry = {
        date,
        spent: getSpent(prev),
        saved: getSaved(prev),
        expenses: [...prev.expenses],
      }
      return { ...prev, expenses: [], history: [...prev.history, dayEntry] }
    })
  }, [update])

  const hardReset = useCallback(() => {
    update(() => ({ ...defaultState }))
  }, [update])

  const saveSettings = useCallback((budget, savingsGoal) => {
    update(prev => ({ ...prev, budget, savingsGoal }))
  }, [update])

  const setup = useCallback((name, cls, budget, savingsGoal) => {
    update(() => ({ ...defaultState, name, cls, budget, savingsGoal }))
  }, [update])

  const selectCat = useCallback((cat) => {
    update(prev => ({ ...prev, selectedCat: cat }))
  }, [update])

  const unlockAchievement = useCallback((id) => {
    update(prev => ({ ...prev, achievements: { ...prev.achievements, [id]: true } }))
  }, [update])

  return {
    S, update,
    getSpent, getSaved,
    addExpense, deleteExpense,
    newDay, hardReset, saveSettings,
    setup, selectCat, unlockAchievement,
  }
}
