import unittest

from stock import valeur


class TestStock(unittest.TestCase):
    def test_valeur(self):
        self.assertEqual(valeur([{"prix": 10, "stock": 2}, {"prix": 2.5, "stock": 0}]), 20)


if __name__ == "__main__":
    unittest.main()
