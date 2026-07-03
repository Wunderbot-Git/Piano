import { useEffect, useState } from 'react'
import { emitNote } from './bus'

export type MidiStatus = 'unsupported' | 'requesting' | 'ready' | 'error'

export interface MidiState {
  status: MidiStatus
  devices: string[]
}

export function useMidi(): MidiState {
  const [state, setState] = useState<MidiState>({ status: 'requesting', devices: [] })

  useEffect(() => {
    if (!('requestMIDIAccess' in navigator)) {
      setState({ status: 'unsupported', devices: [] })
      return
    }

    let access: MIDIAccess | undefined
    let cancelled = false

    const handleMessage = (e: Event) => {
      const data = (e as MIDIMessageEvent).data
      if (!data || data.length < 3) return
      const cmd = data[0] & 0xf0
      const midi = data[1]
      const velocity = data[2]
      if (cmd === 0x90 && velocity > 0) {
        emitNote({ midi, on: true, velocity: velocity / 127, source: 'midi' })
      } else if (cmd === 0x80 || (cmd === 0x90 && velocity === 0)) {
        emitNote({ midi, on: false, velocity: 0, source: 'midi' })
      }
    }

    const refresh = () => {
      if (!access || cancelled) return
      const devices: string[] = []
      access.inputs.forEach((input) => {
        devices.push(input.name ?? 'MIDI-Gerät')
        input.onmidimessage = handleMessage
      })
      setState({ status: 'ready', devices })
    }

    navigator
      .requestMIDIAccess({ sysex: false })
      .then((a) => {
        access = a
        access.onstatechange = refresh
        refresh()
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', devices: [] })
      })

    return () => {
      cancelled = true
      access?.inputs.forEach((input) => {
        input.onmidimessage = null
      })
      if (access) access.onstatechange = null
    }
  }, [])

  return state
}
