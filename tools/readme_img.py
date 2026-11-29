"""README 그림 이름에 판 번호 붙이기 (v22.3)

GitHub 휴대폰 앱은 같은 이름의 그림을 오래 기억해, 그림을 새로 그려도 옛 그림을 보여 준다(v22.2+에서 겪음).
그래서 tools/banner.py·tools/cards.py는 그림을 `docs/img/<이름>-<판>.png`로 쓰고, README의 그림 주소를 새 이름으로 바꾼다.
더는 README가 가리키지 않는 옛 파일은 이름만 알려 준다(지우기는 사람이 정함).
"""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent


def game_ver():
    s = (ROOT / 'src' / 'js' / '05_meta_save.js').read_text(encoding='utf-8')
    return re.search(r"GAME_VER = '(v[\d.]+)'", s).group(1)


def out_path(base):
    """base 예: 'banner', 'card-01' → docs/img/banner-v22.3.png, docs/img/card-01-v22.3.png"""
    return ROOT / 'docs' / 'img' / f'{base}-{game_ver()}.png'


def point_readme(base, old_names=()):
    """README에서 base의 옛 이름(판 번호가 붙은 것·옛 이름들)을 새 이름으로"""
    new = out_path(base).name
    p = ROOT / 'README.md'
    s = p.read_text(encoding='utf-8')
    pats = [rf'docs/img/{re.escape(base)}-v[\d.]+\.png'] + [rf'docs/img/{re.escape(n)}' for n in old_names]
    for pat in pats:
        s = re.sub(pat, 'docs/img/' + new, s)
    p.write_text(s, encoding='utf-8')
    return new


def stale(prefixes):
    """docs/img에 남아 있지만 README가 가리키지 않는 같은 계열 그림"""
    s = (ROOT / 'README.md').read_text(encoding='utf-8')
    return sorted(f.name for f in (ROOT / 'docs' / 'img').glob('*.png')
                  if any(f.name.startswith(x) for x in prefixes) and f.name not in s and f.name != 'banner_title.png')
