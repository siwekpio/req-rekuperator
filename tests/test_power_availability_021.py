# SPDX-License-Identifier: GPL-3.0-only
"""Exercise actual switch class with minimal HA base doubles."""
import ast
from pathlib import Path
import unittest

class ReqEntity:
    def __init__(self, fresh, value):
        self.fresh, self.value = fresh, value
    @property
    def available(self):
        return self.fresh
    def read(self):
        return self.value

class SwitchEntity:
    pass

source = Path(__file__).resolve().parents[1] / 'custom_components/req_rekuperator/switch.py'
node = next(n for n in ast.parse(source.read_text()).body if isinstance(n, ast.ClassDef) and n.name == 'ReqPower')
ns = {'ReqEntity': ReqEntity, 'SwitchEntity': SwitchEntity}
exec(compile(ast.Module(body=[node], type_ignores=[]), str(source), 'exec'), ns)

class PowerAvailability(unittest.TestCase):
    def test_only_known_fresh_boolean_is_available(self):
        for fresh in (True, False):
            for value in (True, False, None, 0, 1, 'unknown'):
                with self.subTest(fresh=fresh, value=value):
                    entity = ns['ReqPower'](fresh, value)
                    self.assertEqual(entity.available, fresh and isinstance(value, bool))
                    self.assertIs(entity.is_on, value)
