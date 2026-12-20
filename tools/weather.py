#!/usr/bin/env python3
"""Weather warning for Taounate, from the official weather service (DGM, marocmeteo.ma).

Run by .github/workflows/weather.yml every 2 hours. Reads today's general warning map
(the same data the DGM home page shows) and writes weather.json at the repo root.
The site shows a banner only when Taounate is ORANGE or RED.

weather.json is rewritten only when something changes, or once a day while a warning is
orange/red (so the site can tell the data is still fresh: it hides warnings older than 1 day).
Usage: python3 tools/weather.py [weather.json]
"""
import json, re, sys, html, datetime, urllib.request

PROVINCE = 'Taounate'
URL = 'https://www.marocmeteo.ma/{lang}/mm-weather/vigilance/general'
PAGE = 'https://www.marocmeteo.ma/ar/vigilance/generale'


def get(lang):
    req = urllib.request.Request(URL.format(lang=lang), headers={'User-Agent': 'Mozilla/5.0 (FAE Taounate site; weather check)', 'Accept': 'application/json'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read().decode('utf-8'))


def level(color):
    """Map the DGM map colour to a level by hue (green, yellow, orange, red)."""
    c = (color or '').lstrip('#')
    if len(c) != 6:
        return 'none'
    r, g, b = (int(c[i:i + 2], 16) for i in (0, 2, 4))
    if g > 200 and r < 150:
        return 'green'
    if r > 200 and g > 230:
        return 'yellow'
    if r > 200 and g >= 120:
        return 'orange'
    if r > 180 and g < 120:
        return 'red'
    return 'none'


def phen(title):
    """'<strong>Taounate</strong><br><h5>الظواهر:</h5> رياح قوية,أمطار' -> 'رياح قوية، أمطار'"""
    t = html.unescape(re.sub(r'<[^>]+>', ' ', title or ''))
    t = t.split(':', 1)[1] if ':' in t else ''
    parts = [p.strip() for p in t.split(',') if p.strip()]
    return parts


def area(data):
    for a in data.get('areas', []):
        if PROVINCE.lower() in (a.get('title') or '').lower():
            return a
    return None


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else 'weather.json'
    ar, fr = area(get('ar')), area(get('fr'))
    if not ar:
        print('Taounate not found in the warning map; nothing written')
        return
    lv = level(ar.get('color'))
    if lv == 'none':
        # an unknown colour: keep the previous file rather than guess
        print('Unknown colour', ar.get('color'), '; nothing written')
        return
    new = {'province': PROVINCE, 'level': lv, 'color': ar.get('color'),
           'ar': '، '.join(phen(ar.get('title'))), 'fr': ', '.join(phen(fr.get('title') if fr else '')),
           'source': PAGE}
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1))).strftime('%Y-%m-%d')
    try:
        old = json.load(open(out, encoding='utf-8'))
    except Exception:
        old = {}
    same = all(old.get(k) == new[k] for k in ('level', 'ar', 'fr'))
    if same and not (lv in ('orange', 'red') and old.get('checked') != today):
        print('No change:', lv, new['ar'])
        return
    new['checked'] = today
    new['since'] = old.get('since') if same else today
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(new, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('Written:', json.dumps(new, ensure_ascii=False))


if __name__ == '__main__':
    main()
