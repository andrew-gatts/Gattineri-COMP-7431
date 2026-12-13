import json
import unittest
from pathlib import Path

GUIDE = json.loads((Path(__file__).resolve().parents[1] / "static/campus-guide.json").read_text())


def answer(question):
    best = None
    best_score = 0
    for entry in GUIDE["entries"]:
        score = sum(keyword in question.lower() for keyword in entry["keywords"])
        if score > best_score:
            best, best_score = entry, score
    return best["answer"] if best else GUIDE["referral"]


class GuideTests(unittest.TestCase):
    def test_password(self):
        self.assertEqual(answer("password reset"), GUIDE["entries"][0]["answer"])

    def test_wifi(self):
        self.assertEqual(answer("secure wifi"), GUIDE["entries"][1]["answer"])

    def test_desk(self):
        self.assertEqual(answer("service desk"), GUIDE["entries"][2]["answer"])

    def test_unsupported(self):
        self.assertEqual(answer("What is the lunch menu?"), GUIDE["referral"])


if __name__ == "__main__":
    unittest.main()
