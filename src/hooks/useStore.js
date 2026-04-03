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
    if (!raw) return defaultState;
    
    const parsed = JSON.parse(raw);
    // Ensure we merge with defaultState to handle missing keys in older versions
    return { ...defaultState, ...parsed };
  } catch (e) {
    console.error("Storage corruption detected. Falling back to default.");
    return defaultState;
  }
}

function saveState(s) {
  try { 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s)) 
  } catch (e) {
    console.error("Failed to save state to LocalStorage.");
  }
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

  // AUDIT FIX: Use Number.EPSILON or round to 2 decimals to prevent floating point errors
  const getSpent = (s = S) => {
    const total = s.expenses.reduce((a, e) => a + (Number(e.amt) || 0), 0);
    return Math.round(total * 100) / 100;
  }

  const getSaved = (s = S) => {
    const saved = Math.max(0, s.budget - getSpent(s));
    return Math.round(saved * 100) / 100;
  }

  const addExpense = useCallback(({ name, amt, cat }) => {
    // AUDIT FIX: Sanitize Input (Ensure amt is a valid positive number)
    const sanitizedAmt = Math.max(0, parseFloat(amt) || 0);
    const sanitizedName = (name || "Unknown Quest").substring(0, 25);

    const exp = {
      id: Date.now(),
      name: sanitizedName,
      amt: sanitizedAmt,
      cat: cat || 'Misc',
      time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
    }

    update(prev => {
      // Gamification logic: XP based on sanitized amount
      const xpGain = Math.floor(sanitizedAmt / 10) + 5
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
  }, [update, getSpent, getSaved])

  const hardReset = useCallback(() => {
    update(() => ({ ...defaultState }))
  }, [update])

  const saveSettings = useCallback((budget, savingsGoal) => {
    // AUDIT FIX: Prevent negative budget/goals via settings
    const b = Math.max(0, parseFloat(budget) || 0);
    const s = Math.max(0, parseFloat(savingsGoal) || 0);
    update(prev => ({ ...prev, budget: b, savingsGoal: s }))
  }, [update])

  const setup = useCallback((name, cls, budget, savingsGoal) => {
    const b = Math.max(0, parseFloat(budget) || 0);
    const s = Math.max(0, parseFloat(savingsGoal) || 0);
    update(() => ({ ...defaultState, name, cls, budget: b, savingsGoal: s }))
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