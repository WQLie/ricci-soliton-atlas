"""Prepare Paffenholz's seven-dimensional list for check-ou7.cjs.
Run in a scratch directory with Python 3. Archives may be supplied locally.
See https://polymake.org/polytopes/paffenholz/www/fano.html
"""
from pathlib import Path
import hashlib, re, tarfile, urllib.request

URL = 'https://polymake.org/polytopes/paffenholz/data/smooth-fano/'
SHA = """D344B06D5D8352CAE8FC272BA4C7C80C4ED3FB6049C4689CC3897D56339F1B74
D70C52F56FF0E95060BC15DDC263604B2F910D74B0F3B4100537BB9187469C43
75023AED951C697402C894C189FE09EC9FAC90B88D1CA83B4D1C0981E1751A35
0FFBCC0451FF39375410F0675A669D7EF7957B3A15BBF16496BCAD75FF5BA63B
1DBEF1C00F590E12607470A5EA3094FE1B05558A941E6598C2534015C5B76914
7C1B71FDA3842081D2F145180826B7B888628AF225836BAA4A29765E868FFFB9
621D1D334803D6C453C293BC1C9533C103A20671E73F86B00F757CCFD7F0A305
3D2072AE29E7FF7A310D7337626503BB7A5B5690BD0A5C2A2BD4854937D45091""".split()
seen = set()
for i, digest in enumerate(SHA):
    archive = Path(f'fano-v7d-{i}.tgz')
    data = archive.read_bytes() if archive.is_file() else urllib.request.urlopen(URL+archive.name,timeout=120).read(50_000_000)
    if hashlib.sha256(data).hexdigest().upper()!=digest:
        raise ValueError(f'Archive mismatch {archive}')
    if not archive.is_file():
        archive.write_bytes(data)
    stream = bytearray()
    with tarfile.open(archive,'r:gz') as tar:
        for member in tar:
            if not member.isfile():
                continue
            ident = int(member.name.split('.')[-2])
            assert ident not in seen
            seen.add(ident)
            prop = tar.extractfile(member).read().split(b'</property>')[0]
            assert b'<property name="VERTICES">' in prop
            rows = [list(map(int,r.split())) for r in re.findall(rb'<v>([^<]+)</v>',prop)]
            assert all(len(v)==8 and v[0]==1 for v in rows)
            stream += ident.to_bytes(4,'little')+len(rows).to_bytes(4,'little')
            for row in rows:
                stream += bytes(x+64 for x in row[1:])
    dest = Path(f'{i}.bin')
    if dest.exists() and dest.read_bytes()!=stream:
        raise ValueError(f'Existing file differs {dest}')
    if not dest.exists():
        dest.write_bytes(stream)
    print(archive, len(seen), flush=True)
assert seen==set(range(72256))
