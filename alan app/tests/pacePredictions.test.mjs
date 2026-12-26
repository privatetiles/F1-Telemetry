import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import Papa from 'papaparse'
import { RACES2, loadDriverPredictions, loadTeamDeltas2, loadPolePredictions, loadCircuitPaceProjections } from '../src/lib/paceData2.ts'
import { PACE_MAPS } from '../src/lib/paceMaps.ts'

const csv = async path => Papa.parse(await readFile(new URL(path, import.meta.url), 'utf8'), { header: true, skipEmptyLines: true }).data
const slowerPositive = value => (1 / (1 + Number(value) / 100) - 1) * 100

test('saved forecasts retain complete grids, team snapshots and pole summaries without latest calibration', async () => {
  const originalFetch = globalThis.fetch
  const requested = []
  globalThis.fetch = async path => {
    requested.push(path)
    return new Response(await readFile(new URL(`../public${path}`, import.meta.url), 'utf8'))
  }
  try {
    const drivers = await loadDriverPredictions()
    const teams = await loadTeamDeltas2()
    const poles = await loadPolePredictions()
    assert.deepEqual(RACES2.map(r => r.label), ['Austria', 'Britain', 'Belgium', 'Hungary', 'Dutch', 'Italy', 'Sepang', 'Singapore', 'Mexico', 'Brazil', 'Las Vegas', 'Qatar', 'Abu Dhabi'])
    assert.equal(drivers.length, 242)
    assert.equal(teams.length, 121)
    assert.equal(poles.length, 11)
    assert.ok(requested.every(path => !path.includes('team_category_delta_inputs_from_2026')))
    const circuitPace = await loadCircuitPaceProjections()
    assert.equal(circuitPace.length, 22)
    for (const race of RACES2) {
      const map = PACE_MAPS.find(m => m.code === race.mapCode)
      assert.ok(map)
      assert.equal(map.year, ['Singapore', 'Mexico', 'Brazil', 'Las Vegas', 'Qatar', 'Abu Dhabi'].includes(race.label) ? 2025 : 2026)
      assert.match(await readFile(new URL(`../public${map.telemetry}`, import.meta.url), 'utf8'), /<svg/)
      const track = JSON.parse(await readFile(new URL(`../public/pace/track_data/${map.trackPrefix}_track.json`, import.meta.url), 'utf8'))
      assert.ok(track.speedScale.min < track.speedScale.max)
      const grid = drivers.filter(d => d.race === race.fullName)
      if (race.forecastUnavailable) {
        assert.ok(['BRA', 'LAS'].includes(race.mapCode))
        assert.equal(grid.length, 0)
        assert.equal(teams.filter(t => t.race === race.fullName).length, 0)
        assert.equal(poles.filter(p => p.race === race.fullName).length, 0)
        const projected = circuitPace.filter(t => t.race === race.fullName)
        assert.equal(projected.length, 11)
        assert.equal(new Set(projected.map(t => t.team)).size, 11)
        assert.equal(projected.find(t => t.team === 'Mercedes').overall, 0)
        for (const team of projected) {
          assert.ok([team.slowShare, team.fastShare, team.straightShare].every(s => s > 0))
          assert.ok(Math.abs(team.slowShare + team.fastShare + team.straightShare - 100) < 1e-8)
          const expected = (team.slow * team.slowShare + team.fast * team.fastShare + team.straight * team.straightShare) / 100
          assert.ok(Math.abs(team.overall - expected) < 1e-10)
        }
        continue
      }
      assert.equal(grid.length, 22)
      assert.equal(new Set(grid.map(d => d.driver)).size, 22)
      assert.deepEqual(grid.map(d => d.position).sort((a, b) => a - b), Array.from({ length: 22 }, (_, i) => i + 1))
      assert.equal(teams.filter(t => t.race === race.fullName).length, 11)
      assert.equal(poles.filter(p => p.race === race.fullName).length, 1)
      assert.ok(grid.every(d => Number.isFinite(d.teamDelta) && Number.isFinite(d.predictedSeconds)))
    }
    assert.notEqual(circuitPace.find(t => t.race === 'São Paulo GP' && t.team === 'Williams').overall,
      circuitPace.find(t => t.race === 'Las Vegas GP' && t.team === 'Williams').overall)
    const dutch = drivers.filter(d => d.race === 'Dutch GP / Zandvoort')
    assert.equal(dutch.filter(d => d.team === 'Williams').length, 2)
    assert.equal(dutch.find(d => d.driver === 'LAW').team, 'Red Bull Racing')
    assert.equal(dutch.find(d => d.driver === 'TSU').team, 'Racing Bulls')
    assert.ok(!dutch.some(d => d.driver === 'HAD'))
    assert.equal(drivers.find(d => d.race === 'Singapore GP' && d.driver === 'HAD').team, 'Red Bull Racing')

    const hungary = poles.find(p => p.race === 'Hungary GP / Hungaroring')
    assert.equal(hungary.anchorDriver, 'LEC')
    assert.equal(hungary.anchorPole, '1:15.372')
    assert.equal(hungary.predictedTime, '1:17.157')
    for (const driver of drivers.filter(d => d.race === hungary.race)) {
      assert.equal(driver.poleTime, hungary.predictedTime)
      assert.equal(driver.poleSeconds, 77.157)
      assert.equal(Math.round((driver.predictedSeconds - driver.gap) * 1000), 77157)
    }

    const legacyFiles = [
      'four_race_2026_delta_predictions_from_new_maps.csv',
      'zandvoort_2026_team_delta_predictions_recency_weighted.csv',
      'monza_2026_team_delta_predictions_from_zandvoort_update.csv',
    ]
    for (const file of legacyFiles) {
      const original = await csv(`../public/pace2/predictions/delta_predictions/${file}`)
      for (const row of original) {
        const actual = teams.find(t => t.race === row.prediction_target_race && t.team === row.team)
        assert.equal(actual.overall, slowerPositive(row.predicted_overall_delta_pct_vs_mercedes))
        assert.equal(actual.slow, slowerPositive(row.predicted_slow_corners_delta_pct))
        assert.equal(actual.fast, slowerPositive(row.predicted_fast_corners_delta_pct))
        assert.equal(actual.straight, slowerPositive(row.predicted_straights_delta_pct))
      }
    }
    for (const [race, file] of [
      ['Sepang GP', 'sepang_2026/qualifying_time_predictions.csv'],
      ['Singapore GP', 'singapore_2026/driver_qualifying_predictions.csv'],
      ['Mexico City GP', 'mexico_2026/driver_qualifying_predictions.csv'],
      ['Qatar GP', 'qatar_2026/driver_qualifying_predictions.csv'],
      ['Abu Dhabi GP', 'abu_dhabi_2026/driver_qualifying_predictions.csv'],
    ]) {
      for (const row of await csv(`../public/pace2/predictions/${file}`)) {
        const actual = drivers.find(d => d.race === race && d.driver === row.driver)
        assert.equal(actual.predictedSeconds, Number(row.predicted_qualifying_seconds))
        assert.equal(actual.predictedTime, row.predicted_qualifying_time)
        assert.equal(actual.gap, Number(row.gap_to_predicted_pole_seconds))
        assert.equal(actual.teamDelta, Number(row.projected_team_pace_pct_vs_mercedes))
        assert.ok(Math.abs(actual.teamDelta - teams.find(t => t.race === race && t.team === row.team).overall) < 1e-10)
      }
    }
    assert.equal(poles.find(p => p.race === 'Sepang GP').predictedTime, '1:34.933')
    assert.equal(poles.find(p => p.race === 'Singapore GP').predictedTime, '1:32.526')
    assert.equal(poles.find(p => p.race === 'Sepang GP').anchorDriver, '')
    assert.equal(poles.find(p => p.race === 'Singapore GP').lowTime, '')
    const mexico = drivers.filter(d => d.race === 'Mexico City GP')
    assert.equal(mexico[0].driver, 'ANT')
    assert.equal(mexico[0].predictedTime, '1:17.925')
    assert.equal(mexico[0].gap, 0)
    for (const [race, poleTime] of [['Qatar GP', '1:21.359'], ['Abu Dhabi GP', '1:24.249']]) {
      const grid = drivers.filter(d => d.race === race)
      assert.deepEqual(grid.filter(d => d.team === 'Haas F1 Team').map(d => d.driver), ['BEA', 'CAM'])
      assert.equal(grid[0].driver, 'ANT')
      assert.equal(grid[0].predictedTime, poleTime)
      assert.equal(poles.find(p => p.race === race).predictedTime, poleTime)
      for (const team of teams.filter(t => t.race === race)) {
        assert.ok(Math.abs(team.slowShare + team.fastShare + team.straightShare - 100) < 1e-8)
        const expected = (team.slow * team.slowShare + team.fast * team.fastShare + team.straight * team.straightShare) / 100
        assert.ok(Math.abs(team.overall - expected) < 1e-10)
      }
    }
    const summary = JSON.parse(await readFile(new URL('../public/pace2/predictions/mexico_2026/summary.json', import.meta.url), 'utf8'))
    assert.equal(summary.target_2026_data_used, false)
    assert.equal(summary.qualifying_timing_through, 'Austin 2026 qualifying')
    assert.equal(summary.category_calibration_through, 'Sepang 2026 qualifying')
    const audit = await csv('../public/pace2/predictions/mexico_2026/telemetry_quality_audit.csv')
    assert.equal(audit.length, 43)
    assert.ok(audit.every(row => row.accepted_for_category_calibration === 'False'))
  } finally {
    globalThis.fetch = originalFetch
  }
})
