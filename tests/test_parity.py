import hashlib,json,math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def test_hashes():
    for name, expected in json.loads((ROOT/'checksums.json').read_text()).items():
        assert hashlib.sha256((ROOT/name).read_bytes()).hexdigest()==expected, name

def test_model():
    def compare(a,b):
        if isinstance(a,dict):
            assert a.keys()==b.keys()
            return sum(compare(v,b[k]) for k,v in a.items())
        if isinstance(a,list):
            assert len(a)==len(b)
            return sum(compare(v,w) for v,w in zip(a,b))
        assert math.isfinite(b) and abs(a-b)<1e-7
        return 1
    assert compare(json.loads((ROOT/'src/Rollout/Model/expected.json').read_text()),json.loads((ROOT/'data/exports/baseline.json').read_text()))==18304
