"""Optional, guest-only reference export for an OpenAI Agents SDK workflow."""
import json,math,platform,subprocess
from pathlib import Path
from agents import Agent,function_tool
ROOT=Path(__file__).resolve().parents[3]

def validate(ref,actual):
    if isinstance(ref,dict):
        if ref.keys()!=actual.keys(): raise ValueError("Invalid reference keys")
        return sum(validate(v,actual[k]) for k,v in ref.items())
    if isinstance(ref,list):
        if len(ref)!=len(actual): raise ValueError("Invalid track length")
        return sum(validate(a,b) for a,b in zip(ref,actual))
    if not math.isfinite(actual) or abs(ref-actual)>=1e-7: raise ValueError("Position mismatch")
    return 1

@function_tool
def verify_model()->str:
    """Rebuild the fixed local Wolfram playbook reference in the Ubuntu guest."""
    if platform.system()!='Linux' or platform.freedesktop_os_release()['ID']!='ubuntu' or 'VirtualBox' not in Path('/sys/class/dmi/id/product_name').read_text():
        raise RuntimeError('Requires an Ubuntu VirtualBox guest')
    script=(ROOT/'scripts/wolfram/model.wl').resolve()
    if not script.is_relative_to(ROOT): raise ValueError('Invalid path')
    subprocess.run(['wolframscript','-file',str(script)],cwd=ROOT,check=True,timeout=180,capture_output=True)
    count=validate(json.loads((ROOT/'src/Rollout/Model/expected.json').read_text()),json.loads((ROOT/'data/exports/baseline.json').read_text()))
    if count!=18304: raise ValueError('Incomplete reference')
    return json.dumps({'verified':count})

agent=Agent(name='Playbook verification',instructions='Only verify the local playbook model and report the returned count.',tools=[verify_model])
