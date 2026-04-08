import requests
from bs4 import BeautifulSoup
import json
import re

def extract_nuxt_data(html_text):
    match = re.search(r'window\.__NUXT__=\((function\(.*?\)\{.*?\}\(.*?\}\)\));?', html_text, re.DOTALL)
    if not match:
        # Sometimes it's direct assignment: window.__NUXT__={...};
        match2 = re.search(r'window\.__NUXT__=(.*?);</script>', html_text, re.DOTALL)
        if match2:
            try:
                # Basic string replacement to make it JSON parsable might be needed,
                # but let's try a naive approach or just regex the text we need.
                pass
            except:
                pass
    
    # Actually, a simpler regex for the content if it's rendered in DOM
    # Let's see if the content is in the NUXT JSON or just look for the question and answer via regex
    pass

url = "https://finance.duxiaoman.com/loanqa/qatpl?ru=allQuestion&id=20001&type=lend"
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
r = requests.get(url, headers=headers)

# The content might just be in <meta name="description" ...>
soup = BeautifulSoup(r.text, 'html.parser')
desc = soup.find('meta', attrs={'name': 'description'})
if desc:
    print("Description:", desc.get('content'))
    
# Let's search the whole HTML for "小额贷款是什么" to see where it lives
for line in r.text.split('\n'):
    if "小额贷款是什么" in line or "小额贷款" in line:
        print(line[:200])

