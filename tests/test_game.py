"""Unit tests for Robin Hood: Abenteuer in Sherwood.

Run with:
    python3 -m unittest tests/test_game.py -v
"""

import os
import re
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read_file(rel_path):
    with open(os.path.join(ROOT, rel_path), "r", encoding="utf-8") as f:
        return f.read()


class TestRobinHoodGame(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read_file("index.html")
        cls.questions_js = read_file("assets/js/questions.js")
        cls.sticker_js = read_file("assets/js/sticker-book.js")

    def test_questions_cover_all_five_grades_with_40_each_and_no_duplicates(self):
        import json
        self.assertIn("window.QUIZ_DATA", self.questions_js)
        self.assertIn('data-grade="5"', self.html)
        parts = re.split(r"\n  (\d):\s*\[", self.questions_js)
        grades_seen = set()
        for i in range(1, len(parts), 2):
            g = int(parts[i])
            grades_seen.add(g)
            body = parts[i + 1]
            counts = {"deutsch": 0, "mathe": 0, "sachkunde": 0}
            for m in re.finditer(r'subject:\s*"([^"]+)",\s*q:\s*"[^"]*",\s*options:\s*(\[[^\]]+\]),\s*answer:\s*(\d+)', body):
                subj, opts_json, ans = m.groups()
                counts[subj] += 1
                opts = json.loads(opts_json)
                self.assertEqual(len(opts), len(set(opts)), f"Duplicate options in grade {g}: {opts}")
                self.assertTrue(0 <= int(ans) < len(opts), f"Answer out of range in grade {g}")
            for subj, cnt in counts.items():
                self.assertGreaterEqual(cnt, 40, f"Grade {g} {subj} has only {cnt} < 40 questions")
        self.assertEqual(grades_seen, {1, 2, 3, 4, 5}, "Expected grades 1..5 in questions.js")

    def test_sticker_book_has_valid_entries(self):
        self.assertIn("window.STICKER_BOOK", self.sticker_js)
        ids = re.findall(r'id:\s*"([^"]+)"', self.sticker_js)
        self.assertGreaterEqual(len(ids), 5, "Expected at least 5 stickers")
        self.assertEqual(len(ids), len(set(ids)), "Sticker IDs must be unique")

    def test_required_level_assets_exist(self):
        for i in range(1, 5):
            self.assertTrue(
                os.path.isfile(os.path.join(ROOT, f"assets/level{i}/bg.jpg")),
                f"Missing assets/level{i}/bg.jpg",
            )
        for i in range(1, 4):
            self.assertTrue(
                os.path.isfile(os.path.join(ROOT, f"assets/level{i}/exit.png")),
                f"Missing assets/level{i}/exit.png",
            )
        for rel in (
            "assets/general/tower.jpeg",
            "assets/level4/tower.jpeg",
            "assets/level4/tree.jpeg",
            "assets/level4/sprite_holiday_objects.png",
        ):
            self.assertTrue(os.path.isfile(os.path.join(ROOT, rel)), f"Missing {rel}")

    def test_no_villager_dialog_soft_lock(self):
        self.assertIn("v.dialogCooldown = 3.5", self.html)
        self.assertNotIn("v.dialogOpened = true", self.html)

    def test_villagers_have_solid_collision(self):
        self.assertIn("const vHalfW = 16;", self.html)

    def test_key_e_removed(self):
        self.assertNotIn("code === 'KeyE'", self.html)
        self.assertNotIn('id="touchTalkBtn"', self.html)

    def test_difficulty_bundles_allies_and_arrows(self):
        self.assertIn("allies: 2", self.html)
        self.assertIn("allies: 1", self.html)
        self.assertIn("allies: 0", self.html)
        self.assertNotIn('id="startAllyRow"', self.html)

    def test_gdpr_no_google_fonts(self):
        self.assertNotIn("fonts.googleapis.com", self.html)

    def test_goatcounter_present(self):
        self.assertIn("codingmaster.goatcounter.com/count", self.html)

    def test_no_duplicate_dynamic_math_options(self):
        self.assertIn("uniqueNumOpts", self.html)
        self.assertNotIn("String(Math.max(0, ans - 1))", self.html)

    def test_mobile_viewport_fix_present(self):
        self.assertIn("100dvh", self.html)
        self.assertIn("safe-area-inset-bottom", self.html)


if __name__ == "__main__":
    unittest.main()
