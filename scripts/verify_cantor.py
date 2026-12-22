# SPDX-License-Identifier: AGPL-3.0-or-later
import unittest

def diagonal_inverse(rows):
    return "".join("0" if r[i] == "1" else "1" for i, r in enumerate(rows))

class TestCantor(unittest.TestCase):
    def test_finite_powerset(self):
        for n in range(6):
            self.assertGreater(2 ** n, n)
    def test_hilbert_bijections(self):
        self.assertEqual([n + 1 for n in range(1, 6)], [2, 3, 4, 5, 6])
        self.assertEqual([2 * n for n in range(1, 6)], [2, 4, 6, 8, 10])
    def test_diagonal(self):
        m = ["10110", "01011", "11001", "00110", "10011"]
        inv = diagonal_inverse(m)
        self.assertTrue(all(inv[i] != m[i][i] for i in range(len(m))))
    def test_cantor_set_and_paradox(self):
        self.assertAlmostEqual((2 / 3) ** 10, 1024 / 59049)
        self.assertGreater(2 ** 4, 4)

if __name__ == "__main__":
    unittest.main()
