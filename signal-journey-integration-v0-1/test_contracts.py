"""Static contracts for Athena → POS-Lite Signal Journey candidate.
Run from repository root: python -m unittest discover -s signal-journey-integration-v0-1 -p 'test_*.py'
These tests do NOT qualify real browser navigation or provider execution.
"""
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
A=ROOT/'athena-signal-journey-v0-1'
P=ROOT/'pos-lite-signal-journey-v0-1'
class CandidateContractTests(unittest.TestCase):
    def test_both_routes_exist(self):
        for path in (A,P):
            for f in ('index.html','style.css','app.js'):self.assertTrue((path/f).is_file())
    def test_bidirectional_navigation(self):
        self.assertIn('../pos-lite-signal-journey-v0-1/',(A/'app.js').read_text())
        self.assertIn('../pos-lite-signal-journey-v0-1/',(A/'index.html').read_text())
        self.assertIn('../athena-signal-journey-v0-1/',(P/'index.html').read_text())
    def test_shared_handoff_key_and_schema(self):
        for key in ('proam.athena.posLiteV4.handoff.v0.1','proam.athena.poslite-handoff/v0.1'):
            self.assertIn(key,(A/'app.js').read_text());self.assertIn(key,(P/'app.js').read_text())
    def test_handoff_limits(self):
        self.assertIn('3000',(A/'app.js').read_text());self.assertIn('15*60*1000',(P/'app.js').read_text())
    def test_seven_stages(self):self.assertEqual((P/'index.html').read_text().count('data-stage="'),7)
    def test_four_views(self):self.assertEqual((P/'index.html').read_text().count('data-view="'),4)
    def test_three_roles(self):
        for role in ('aletheia','andreas','athena'):self.assertIn('data-role="'+role+'"',(P/'index.html').read_text())
    def test_aqj(self):
        h=(P/'index.html').read_text()
        for label in ('AQJ','Actionable','Qualified','Justified'):self.assertIn(label,h)
    def test_disabled_real_execution(self):
        h=(P/'index.html').read_text()
        for label in ('Run Athena · GATED','Run Notebook Preflight · GATED','Promote to Graph · GATED'):self.assertIn(label,h)
    def test_no_network_api(self):
        for path in (A,P):self.assertIn("connect-src 'none'",(path/'index.html').read_text())
    def test_no_autorecord(self):
        self.assertIn('Review it before recording',(P/'app.js').read_text())
        self.assertIn("record-signal",(P/'app.js').read_text())
    def test_local_candidate_telemetry(self):
        js=(P/'app.js').read_text()
        for key in ('UNVERIFIED_LOCAL_SESSION','HOLD_NOT_BOUND','state.records.push(r)'):self.assertIn(key,js)
    def test_existing_front_porch_asset_reused(self):
        for path in (A,P):self.assertIn('../athena-integrity-agent-v0-1/assets/athena-helmet-only.svg',(path/'index.html').read_text())
    def test_legacy_routes_not_overwritten(self):
        self.assertFalse((ROOT/'athena-signal-journey-v0-1'/'README_PREDECESSOR_REPLACED').exists())
    def test_mobile_responsive(self):
        self.assertIn('max-width:720px',(P/'style.css').read_text())
        self.assertIn('safe-area-inset-bottom',(P/'style.css').read_text())
if __name__=='__main__':unittest.main()
