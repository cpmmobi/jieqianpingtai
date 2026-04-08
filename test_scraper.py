import requests
from bs4 import BeautifulSoup

url = "https://finance.duxiaoman.com/loanqa/allQuestion?ru=loanqa&type=lend"
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

response = requests.get(url, headers=headers)
soup = BeautifulSoup(response.text, 'html.parser')

links = soup.find_all('a', href=True)
q_links = []
for link in links:
    if '/loanqa/' in link['href'] and len(link.get_text(strip=True)) > 5:
        href = link['href']
        if not href.startswith('http'):
            href = 'https://finance.duxiaoman.com' + href
        q_links.append({"text": link.get_text(strip=True), "url": href})

if q_links:
    first = q_links[0]
    print("Fetching:", first['url'])
    r = requests.get(first['url'], headers=headers)
    s = BeautifulSoup(r.text, 'html.parser')
    
    # Try to extract actual answer content. It's usually in specific divs.
    print("Page Title:", s.title.string if s.title else "No Title")
    
    # In Nuxt/Vue apps, data might be inside a script tag __NUXT__
    import json
    import re
    nuxt_script = s.find('script', string=re.compile('window\.__NUXT__'))
    if nuxt_script:
        print("Found __NUXT__ script, length:", len(nuxt_script.string))
        # we could parse this but let's just see if there's any text in typical classes
    
    ans = s.find('div', class_=re.compile('.*answer.*|.*content.*|.*article.*'))
    if ans:
        print("Found div matching answer/content:")
        print(ans.get_text(strip=True)[:200])
    else:
        print("No matching div. Paragraphs:")
        for p in s.find_all('p')[:5]:
            print(p.get_text(strip=True))
