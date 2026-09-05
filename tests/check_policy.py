#!/usr/bin/env python3
"""Static skill contract checks, not model-behavior or token-savings tests.

Usage: python3 tests/check_policy.py [skill_directory]
Uses only the Python standard library. No model calls or network access.
"""
from pathlib import Path
import re
import sys
import unittest

ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]


def read(relative: str) -> str:
    path = ROOT / relative
    return path.read_text(encoding="utf-8") if path.is_file() else ""


class PolicyContract(unittest.TestCase):
    def setUp(self) -> None:
        self.skill = read("SKILL.md")
        self.normalized = " ".join(self.skill.split())
        self.metadata = read("agents/openai.yaml")

    def test_selective_description(self) -> None:
        match = re.search(r"^description: (.+)$", self.skill, re.M)
        self.assertIsNotNone(match)
        description = match.group(1)
        self.assertLessEqual(len(description), 500)
        self.assertIn("material", description)
        self.assertNotIn("especially before spawning subagents", description)

    def test_quiet_auto_fast_path(self) -> None:
        for phrase in ("AUTO (default)", "no routing table", "no extra approval",
                       "Return to the task", "Multiple phases or subagents alone"):
            self.assertIn(phrase, self.normalized)

    def test_no_blanket_routing_gate(self) -> None:
        for phrase in ("Do not mutate files or spawn subagents until", "Never rely on inheritance",
                       "Any red flag keeps the routing gate closed", "Approval required:"):
            self.assertNotIn(phrase, self.normalized)

    def test_review_is_not_automatic_execution_or_approval(self) -> None:
        for phrase in ("REVIEW", "does not authorize implementation",
                       "asks to approve the route first", "retain that requested gate"):
            self.assertIn(phrase, self.normalized)

    def test_material_triggers_and_total_work(self) -> None:
        for phrase in ("reasoning failures", "quota", "risk", "handoffs", "Do not manufacture"):
            self.assertIn(phrase, self.skill)

    def test_host_truth_and_safe_fallback(self) -> None:
        for phrase in ("configuration overrides", "never invent", "current capable executor",
                       "affected action", "user-pinned", "plan-only"):
            self.assertIn(phrase, self.normalized)

    def test_all_existing_model_preferences_retained(self) -> None:
        for model in ("gpt-6-astra", "gpt-daybreak-blue-latest", "gpt-5.6-sol",
                      "gpt-5.6-luna", "gpt-reserve", "gpt-5.6-terra"):
            self.assertIn(model, self.skill)
        for phrase in ("no global default", "Daybreak", "max", "20%", "Minimize"):
            self.assertIn(phrase, self.skill)

    def test_approval_boundaries(self) -> None:
        for phrase in ("Terra", "new paid API", "new provider", "sensitive-data transfer",
                       "sandbox", "destructive-action"):
            self.assertIn(phrase, self.normalized)
        self.assertIn("already authorized", self.normalized)

    def test_implicit_invocation_and_nonblocking_ui(self) -> None:
        self.assertRegex(self.metadata, r"(?m)^  allow_implicit_invocation: true$")
        self.assertIn("$modellgihjt", self.metadata)
        self.assertIn("AUTO", self.metadata)
        self.assertNotIn("for my approval", self.metadata)

    def test_core_stays_small(self) -> None:
        self.assertLessEqual(len(self.skill.split()), 850)

    def test_optional_reference_contracts(self) -> None:
        astra = read("references/astra.md")
        reserve = read("references/luna-reserve.md")
        self.assertIn("current", astra)
        self.assertIn("AUTO", astra)
        self.assertNotIn("approval under the main routing contract", astra)
        for phrase in ("20%", "Unknown or stale", "Never use Reserve", "handoff"):
            self.assertIn(phrase, reserve)
        self.assertIn("not a provider entitlement", reserve)

    def test_links_cases_and_svg_are_consistent(self) -> None:
        for path in ("SKILL.md", "README.md", "README.ko.md"):
            text = read(path)
            self.assertTrue(text, path)
            for target in re.findall(r"\]\(([^)]+)\)", text):
                if "://" not in target and not target.startswith("#"):
                    self.assertTrue((ROOT / target.split("#")[0]).is_file(), target)
        cases = read("tests/routing-cases.md")
        self.assertIn("not been executed", " ".join(cases.split()))
        self.assertIn("AUTO", cases)
        self.assertIn("REVIEW", cases)
        import xml.etree.ElementTree as ET
        svg = read("assets/architecture-bilingual.svg")
        self.assertTrue(svg)
        ET.fromstring(svg)
        self.assertIn("AUTO", svg)
        self.assertNotIn("Approve the exact routing revision", svg)


if __name__ == "__main__":
    unittest.main(argv=[sys.argv[0]], verbosity=2)
